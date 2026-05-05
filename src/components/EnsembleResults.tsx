import { motion } from "framer-motion";
import type { EnsembleResult, ModelResult, WatsonNluResult } from "@/lib/detection-service";

interface EnsembleResultsProps {
  result: EnsembleResult;
  preview?: string | null;
  isBlurred?: boolean;
  onToggleBlur?: () => void;
}

type AgreementKey = EnsembleResult["agreement"];

type AgreementStyle = {
  label: string;
  color: string;
  border: string;
  bg: string;
};

export default function EnsembleResults({
  result,
}: EnsembleResultsProps) {

  if (!result) return null;

  const aiProbability = result?.ai_probability || 0;

  const isAI = aiProbability > 50;
  const watsonNlu = result?.ibm_services?.watson_nlu;
  const showWatsonNlu =
    watsonNlu &&
    watsonNlu.status !== "skipped";

  const agreementStyles: Record<AgreementKey, AgreementStyle> = {
    high: {
      label: "High Agreement",
      color: "text-green-400",
      border: "border-green-500/30",
      bg: "bg-green-500/10",
    },

    medium: {
      label: "Medium Agreement",
      color: "text-yellow-400",
      border: "border-yellow-500/30",
      bg: "bg-yellow-500/10",
    },

    moderate: {
      label: "Moderate Agreement",
      color: "text-yellow-400",
      border: "border-yellow-500/30",
      bg: "bg-yellow-500/10",
    },

    low: {
      label: "Low Agreement",
      color: "text-red-400",
      border: "border-red-500/30",
      bg: "bg-red-500/10",
    },

    error: {
      label: "Error",
      color: "text-gray-400",
      border: "border-gray-500/30",
      bg: "bg-gray-500/10",
    },
  };

  const agreement =
    agreementStyles[result?.agreement] ||
    agreementStyles.error;

  const modelEntries = Object.entries(result?.models || {}) as [string, ModelResult][];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 text-white"
    >

      {/* TOP SECTION */}
      <div className="flex flex-col lg:flex-row justify-between gap-8">

        {/* LEFT */}
        <div className="space-y-6 flex-1">

          {/* BADGE */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className={`inline-flex items-center px-5 py-2 rounded-full border ${agreement.bg} ${agreement.border} ${agreement.color}`}
          >
            <div className="w-2 h-2 rounded-full bg-current mr-3" />

            <span className="font-semibold">
              {agreement.label}
            </span>
          </motion.div>

          {/* EXPLANATION */}
          <div className="rounded-3xl border border-cyan-500/20 bg-black/40 backdrop-blur-xl p-8">

            <h2 className="text-3xl font-bold mb-4">
              Detection Explanation
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed">
              {result?.explanation}
            </p>

          </div>
        </div>

        {/* RIGHT SCORE */}
        <motion.div
          initial={{ scale: 0.7 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center items-center"
        >

          <div className="relative w-52 h-52">

            {/* GLOW */}
            <div
              className={`absolute inset-0 rounded-full blur-3xl opacity-40 ${
                isAI
                  ? "bg-red-500"
                  : "bg-cyan-400"
              }`}
            />

            {/* CIRCLE */}
            <div
              className={`relative w-full h-full rounded-full border-[10px] flex flex-col items-center justify-center ${
                isAI
                  ? "border-red-400"
                  : "border-cyan-400"
              } bg-black/50 backdrop-blur-xl`}
            >

              <div
                className={`text-6xl font-extrabold ${
                  isAI
                    ? "text-red-400"
                    : "text-cyan-400"
                }`}
              >
                {result?.ensemble_score || 0}
              </div>

              <div className="text-gray-400 mt-2">
                / 10
              </div>

            </div>
          </div>
        </motion.div>
      </div>

      {/* MODEL CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {modelEntries.map(
          ([key, model], index) => (

            <motion.div
              key={key}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                scale: 1.03,
              }}
              className="rounded-3xl border border-cyan-500/20 bg-black/40 backdrop-blur-xl p-6 shadow-xl"
            >

              <h3 className="text-2xl font-bold capitalize mb-6">
                {key}
              </h3>

              <div className="space-y-3">

                <div className="text-lg">
                  Score:
                  <span className="ml-2 text-cyan-400 font-bold">
                    {model?.score}
                  </span>
                </div>

                <div className="text-lg">
                  Confidence:
                  <span className="ml-2 text-cyan-400 font-bold">
                    {model?.confidence}%
                  </span>
                </div>

                <div
                  className={`font-bold text-xl ${
                    model?.label === "AI-Generated"
                      ? "text-red-400"
                      : "text-green-400"
                  }`}
                >
                  {model?.label}
                </div>

              </div>
            </motion.div>
          )
        )}
      </div>

      {/* ANALYSIS */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-3xl border border-cyan-500/20 bg-black/40 backdrop-blur-xl p-8"
      >

        <h3 className="text-3xl font-bold mb-6">
          Analysis Breakdown
        </h3>

        {(result?.details || []).map(
          (detail, index: number) => (

            <div
              key={index}
              className="flex justify-between py-4 border-b border-white/10"
            >

              <span className="text-lg">
                {detail?.label}
              </span>

              <span
                className={`font-bold text-lg ${
                  detail?.flag === "danger"
                    ? "text-red-400"
                    : detail?.flag === "warning"
                      ? "text-yellow-400"
                      : "text-green-400"
                }`}
              >
                {detail?.value}
              </span>

            </div>
          )
        )}

      </motion.div>

      {showWatsonNlu && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-3xl border border-blue-500/20 bg-black/40 backdrop-blur-xl p-8"
        >

          <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between mb-6">
            <div>
              <h3 className="text-3xl font-bold">
                IBM Watson NLU
              </h3>
              <p className="text-gray-400 mt-2">
                {watsonNlu.message}
              </p>
            </div>

            <span className={`w-fit rounded-full border px-4 py-1.5 text-sm font-semibold ${
              watsonNlu.status === "analyzed"
                ? "border-green-500/30 bg-green-500/10 text-green-400"
                : "border-yellow-500/30 bg-yellow-500/10 text-yellow-400"
            }`}>
              {watsonNlu.status.replace("_", " ")}
            </span>
          </div>

          {watsonNlu.status === "analyzed" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-lg font-bold mb-3">
                  Tone
                </h4>
                <div className="space-y-2 text-gray-300">
                  <div className="flex justify-between gap-4">
                    <span>Sentiment</span>
                    <span className="font-semibold text-cyan-400">
                      {watsonNlu.sentiment?.label || "neutral"}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Emotion</span>
                    <span className="font-semibold text-cyan-400 capitalize">
                      {watsonNlu.top_emotion?.label || "none"}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-3">
                  Keywords
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(watsonNlu.keywords || []).map((keyword: WatsonNluResult["keywords"][number]) => (
                    <span
                      key={keyword.text}
                      className="rounded-full bg-blue-500/10 border border-blue-500/20 px-3 py-1 text-sm text-blue-200"
                    >
                      {keyword.text}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-3">
                  Signals
                </h4>
                <div className="space-y-2">
                  {(watsonNlu.risk_signals || []).map((signal: string) => (
                    <div
                      key={signal}
                      className="text-sm text-gray-300 border-b border-white/10 pb-2 last:border-b-0"
                    >
                      {signal}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </motion.div>
      )}

    </motion.div>
  );
}
