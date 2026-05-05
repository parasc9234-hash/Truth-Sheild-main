import os
from pathlib import Path
from typing import Any


try:
     from dotenv import load_dotenv
except Exception:  # pragma: no cover - optional convenience dependency
    load_dotenv = None


if load_dotenv:
    load_dotenv()
    load_dotenv(Path(__file__).resolve().parents[1] / ".env")


def _empty_nlu_result(status: str, message: str) -> dict[str, Any]:
    return {
        "service": "IBM Watson Natural Language Understanding",
        "status": status,
        "message": message,
        "sentiment": None,
        "top_emotion": None,
        "keywords": [],
        "entities": [],
        "categories": [],
        "risk_signals": [],
    }


def _top_emotion(emotions: dict[str, float]) -> dict[str, Any] | None:
    if not emotions:
        return None

    name, score = max(emotions.items(), key=lambda item: item[1])
    return {"label": name, "score": round(float(score), 3)}


def _risk_signals(sentiment: dict[str, Any] | None, top_emotion: dict[str, Any] | None) -> list[str]:
    signals: list[str] = []

    sentiment_score = float((sentiment or {}).get("score") or 0)
    if sentiment_score <= -0.45:
        signals.append("Strong negative framing")

    if top_emotion and top_emotion["label"] in {"anger", "fear", "disgust"} and top_emotion["score"] >= 0.45:
        signals.append(f"High {top_emotion['label']} language")

    return signals


def analyze_text_with_watson_nlu(text: str | None) -> dict[str, Any]:
    clean_text = (text or "").strip()
    if not clean_text:
        return _empty_nlu_result("skipped", "Add a caption or claim to run IBM Watson NLU.")

    api_key = os.getenv("IBM_WATSON_NLU_APIKEY")
    service_url = os.getenv("IBM_WATSON_NLU_URL")
    version = os.getenv("IBM_WATSON_NLU_VERSION", "2022-04-07")

    if not api_key or not service_url:
        return _empty_nlu_result(
            "not_configured",
            "Set IBM_WATSON_NLU_APIKEY and IBM_WATSON_NLU_URL to enable Watson NLU.",
        )

    try:
        from ibm_cloud_sdk_core.authenticators import IAMAuthenticator
        from ibm_watson import NaturalLanguageUnderstandingV1
        from ibm_watson.natural_language_understanding_v1 import (
            CategoriesOptions,
            EmotionOptions,
            EntitiesOptions,
            Features,
            KeywordsOptions,
            SentimentOptions,
        )
    except Exception as exc:
        return _empty_nlu_result(
            "dependency_missing",
            f"Install backend requirements to enable Watson NLU: {exc}",
        )

    try:
        authenticator = IAMAuthenticator(api_key)
        service = NaturalLanguageUnderstandingV1(version=version, authenticator=authenticator)
        service.set_service_url(service_url)

        response = service.analyze(
            text=clean_text[:50000],
            features=Features(
                categories=CategoriesOptions(limit=3),
                emotion=EmotionOptions(),
                entities=EntitiesOptions(sentiment=True, limit=5),
                keywords=KeywordsOptions(sentiment=True, emotion=True, limit=5),
                sentiment=SentimentOptions(),
            ),
        ).get_result()

        sentiment = response.get("sentiment", {}).get("document")
        emotions = response.get("emotion", {}).get("document", {}).get("emotion", {})
        top_emotion = _top_emotion(emotions)

        result = {
            "service": "IBM Watson Natural Language Understanding",
            "status": "analyzed",
            "message": "Text context analyzed with IBM Watson NLU.",
            "sentiment": sentiment,
            "top_emotion": top_emotion,
            "keywords": [
                {
                    "text": item.get("text"),
                    "relevance": round(float(item.get("relevance", 0)), 3),
                    "sentiment": item.get("sentiment", {}).get("label"),
                }
                for item in response.get("keywords", [])[:5]
            ],
            "entities": [
                {
                    "text": item.get("text"),
                    "type": item.get("type"),
                    "relevance": round(float(item.get("relevance", 0)), 3),
                    "sentiment": item.get("sentiment", {}).get("label"),
                }
                for item in response.get("entities", [])[:5]
            ],
            "categories": [
                {
                    "label": item.get("label"),
                    "score": round(float(item.get("score", 0)), 3),
                }
                for item in response.get("categories", [])[:3]
            ],
            "risk_signals": _risk_signals(sentiment, top_emotion),
        }

        if not result["risk_signals"]:
            result["risk_signals"].append("No strong language-risk signal detected")

        return result
    except Exception as exc:
        return _empty_nlu_result("error", f"Watson NLU analysis failed: {exc}")
