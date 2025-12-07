import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { question, answer, jobRole, experienceLevel } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log(`Evaluating answer for: ${jobRole} (${experienceLevel})`);
    console.log(`Question: ${question}`);
    console.log(`Answer length: ${answer?.length || 0} characters`);

    const prompt = `You are an expert interviewer evaluating a candidate's answer for a ${jobRole} position (${experienceLevel} level).

Question: ${question}

Candidate's Answer: ${answer}

Please evaluate this answer and provide:
1. A score from 0 to 100 based on the quality, completeness, and relevance of the answer
2. Constructive feedback highlighting strengths and areas for improvement
3. Suggestions for a better answer if applicable

Respond in this exact JSON format:
{
  "score": <number 0-100>,
  "feedback": "<your detailed feedback as a string>"
}`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: "You are an expert interviewer providing constructive feedback. Always respond with valid JSON." },
          { role: "user", content: prompt },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error("Failed to evaluate answer");
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    console.log("AI response:", content);

    // Parse the evaluation from the response
    let evaluation;
    try {
      // Try to extract JSON from the response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        evaluation = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("No JSON object found in response");
      }
    } catch (parseError) {
      console.error("Failed to parse evaluation:", parseError);
      // Fallback evaluation
      evaluation = {
        score: 70,
        feedback: "Your answer demonstrates understanding of the topic. Consider providing more specific examples and quantifying your achievements where possible. Keep practicing to improve your interview skills!",
      };
    }

    // Ensure score is within valid range
    const score = Math.max(0, Math.min(100, Math.round(evaluation.score || 70)));

    return new Response(JSON.stringify({ 
      score, 
      feedback: evaluation.feedback || "Great effort! Keep practicing to improve further." 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in evaluate-answer:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
