import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { jobRole, experienceLevel, interviewId } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log(`Generating questions for: ${jobRole} (${experienceLevel})`);

    const prompt = `You are an expert technical interviewer. Generate exactly 5 interview questions for a ${experienceLevel} level candidate applying for the position of ${jobRole}.

The questions should:
- Be appropriate for the experience level (${experienceLevel})
- Cover a mix of technical skills, problem-solving, and behavioral aspects
- Be clear and specific
- Progress from easier to more challenging

Return ONLY a JSON array of exactly 5 question strings, nothing else. Example format:
["Question 1?", "Question 2?", "Question 3?", "Question 4?", "Question 5?"]`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: "You are an expert technical interviewer. Always respond with valid JSON." },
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
      throw new Error("Failed to generate questions");
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    console.log("AI response:", content);

    // Parse the questions from the response
    let questions: string[];
    try {
      // Try to extract JSON from the response
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        questions = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("No JSON array found in response");
      }
    } catch (parseError) {
      console.error("Failed to parse questions:", parseError);
      // Fallback questions
      questions = [
        `Tell me about your experience related to ${jobRole}.`,
        `What are the key skills required for a ${jobRole}?`,
        `Describe a challenging project you worked on.`,
        `How do you stay updated with industry trends?`,
        `Where do you see yourself in 5 years?`,
      ];
    }

    // Insert questions into database
    const questionsToInsert = questions.slice(0, 5).map((question, index) => ({
      interview_id: interviewId,
      question: question,
      order_index: index,
    }));

    const { error: insertError } = await supabase
      .from("interview_questions")
      .insert(questionsToInsert);

    if (insertError) {
      console.error("Error inserting questions:", insertError);
      throw insertError;
    }

    console.log(`Successfully generated ${questionsToInsert.length} questions`);

    return new Response(JSON.stringify({ success: true, count: questionsToInsert.length }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in generate-questions:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
