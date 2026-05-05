from fastapi import FastAPI, File, Form, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from ibm_services import analyze_text_with_watson_nlu
from inference import analyze_image

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/detect")
async def detect(
    file: UploadFile = File(...),
    media_type: str = Form("image"),
    context_text: str | None = Form(None),
):
    result = await analyze_image(file)
    watson_nlu = analyze_text_with_watson_nlu(context_text)
    result["media_type"] = media_type
    result["ibm_services"] = {
        "watson_nlu": watson_nlu
    }

    if watson_nlu["status"] != "skipped":
        flag = "safe" if watson_nlu["status"] == "analyzed" else "warning"
        result["details"].append({
            "label": "IBM Watson NLU",
            "value": watson_nlu["status"].replace("_", " ").title(),
            "flag": flag,
        })

    return result
