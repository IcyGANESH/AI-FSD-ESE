const { GoogleGenerativeAI } = require('@google/generative-ai');

// AI recommendation endpoint using Google Gemini (Generative Language API)
exports.recommend = async (req, res, next) => {
  try {
    const { employeeId, promptType } = req.body;
    const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

    if (!geminiKey) {
      console.warn("No Gemini Key provided, returning mock AI recommendation.");
      const mockRec = "Based on recent metrics, this employee exhibits strong leadership potential and requires advanced technical training. Highly recommended for promotion review in the next cycle.";
      return res.json({ recommendation: mockRec, provider: 'mock', model: 'mock-ai' });
    }

    if (!employeeId) {
      return res.status(400).json({ message: 'employeeId is required' });
    }

    const systemPrompt = 'You are an HR analyst. Provide concise promotion, training, and skill enhancement suggestions for an employee.';
    const userPrompt = `Generate ${promptType || 'recommendations'} for employee with id ${employeeId}. Include promotion eligibility (yes/no), training topics, skill improvement steps, and short feedback.`;
    const promptText = `${systemPrompt}\n\n${userPrompt}`;
    const api = new GoogleGenerativeAI(geminiKey);
    const model = api.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const result = await model.generateContent({
      contents: [
        {
          role: 'user',
          parts: [{ text: promptText }]
        }
      ]
    });

    const recommendation = result.response.text();
    return res.json({ recommendation, provider: 'gemini', model: 'gemini-2.5-flash' });
  } catch (err) {
    const errorMessage = err?.response?.data?.error?.message || err?.message || 'Unknown Gemini error';
    console.error('Gemini SDK request error:', errorMessage);
    return res.status(502).json({ message: `Gemini request failed: ${errorMessage}` });
  }
};
