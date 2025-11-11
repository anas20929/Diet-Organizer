
import { GoogleGenAI, Type } from "@google/genai";
import type { UserData, DietPlan } from "../types";

const dietPlanSchema = {
    type: Type.OBJECT,
    properties: {
      weeklyPlan: {
        type: Type.ARRAY,
        description: "An array of 7 daily diet plans, one for each day of the week, starting with Monday.",
        items: {
          type: Type.OBJECT,
          required: ["day", "meals", "dailyTotals"],
          properties: {
            day: { type: Type.STRING, description: "Day of the week (e.g., Monday)." },
            meals: {
              type: Type.OBJECT,
              required: ["breakfast", "lunch", "dinner", "snack1", "snack2"],
              properties: {
                breakfast: { type: Type.STRING, description: "Description of the breakfast meal." },
                lunch: { type: Type.STRING, description: "Description of the lunch meal." },
                dinner: { type: Type.STRING, description: "Description of the dinner meal." },
                snack1: { type: Type.STRING, description: "Description of the first snack." },
                snack2: { type: Type.STRING, description: "Description of the second snack." }
              }
            },
            dailyTotals: {
              type: Type.OBJECT,
              required: ["calories", "protein", "carbs", "fat"],
              properties: {
                calories: { type: Type.NUMBER, description: "Total estimated calories for the day." },
                protein: { type: Type.NUMBER, description: "Total estimated protein in grams for the day." },
                carbs: { type: Type.NUMBER, description: "Total estimated carbohydrates in grams for the day." },
                fat: { type: Type.NUMBER, description: "Total estimated fat in grams for the day." }
              }
            }
          }
        }
      }
    }
  };

export const generateDietPlan = async (userData: UserData): Promise<DietPlan> => {
    const ai = new GoogleGenAI({ apiKey: "AIzaSyCNsb-E2Di9-I2LetsYF6gy5DH1yPOb0TY" });

    const prompt = `
        You are an expert nutritionist and diet planner. Your task is to create a personalized, healthy, and balanced 7-day diet plan based on the user's information.

        User Data:
        - Age: ${userData.age}
        - Gender: ${userData.gender}
        - Height: ${userData.height} cm
        - Weight: ${userData.weight} kg
        - Activity Level: ${userData.activityLevel} (Sedentary: little to no exercise, Lightly Active: light exercise/sports 1-3 days/week, Moderately Active: moderate exercise/sports 3-5 days/week, Very Active: hard exercise/sports 6-7 days a week)
        - Primary Health Goal: ${userData.healthGoal}
        - Dietary Preferences & Restrictions: ${userData.preferences || 'None specified'}

        Instructions:
        1.  Calculate an appropriate daily calorie and macronutrient target based on the user's data and goals. Use a standard formula like Mifflin-St Jeor for BMR and multiply by the activity factor.
        2.  Create a diverse and realistic 7-day meal plan (Monday to Sunday).
        3.  For each day, provide specific meal suggestions for breakfast, lunch, dinner, and two snacks.
        4.  The meal descriptions should be clear and concise (e.g., "Grilled chicken breast (150g) with quinoa (1 cup) and steamed broccoli.").
        5.  Ensure the plan aligns with the user's dietary preferences and restrictions.
        6.  Provide estimated daily totals for calories, protein (g), carbs (g), and fat (g).
        7.  Return the entire plan in a single JSON object that strictly adheres to the provided schema. Do not include any introductory text or markdown formatting outside of the JSON object.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: dietPlanSchema,
            },
        });

        const jsonText = response.text.trim();
        const plan = JSON.parse(jsonText);
        
        if (!plan.weeklyPlan || plan.weeklyPlan.length !== 7) {
            throw new Error("AI response did not contain a valid 7-day week plan.");
        }
        
        return plan;

    } catch (error) {
        console.error("Error generating diet plan:", error);
        throw new Error("Failed to generate a diet plan. The AI may be experiencing high demand. Please try again later.");
    }
};
