const { GoogleGenerativeAI } = require('@google/generative-ai');

(async () => {
  try {
    const client = new GoogleGenerativeAI('AIzaSyDq3wObuRkSpcLZIAjdgso-Qe1m345vaf8');
    const model = client.getGenerativeModel({ model: 'gemini-1.5-flash-latest' });
    const result = await model.generateContent("Hello?");
    console.log('OK', result.response.text());
  } catch (err) {
    console.error('ERR', err.message);
  }
})();
