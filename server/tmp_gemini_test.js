const { GoogleGenerativeAI } = require('@google/generative-ai');

(async () => {
  try {
    const client = new GoogleGenerativeAI('AIzaSyDq3wObuRkSpcLZIAjdgso-Qe1m345vaf8');
    const model = client.getGenerativeModel({ model: 'text-bison-001' });
    const result = await model.generateContent({
      contents: [{
        role: 'user',
        parts: [{ text: 'Hello, test' }]
      }]
    });
    console.log('OK', JSON.stringify(result, null, 2));
  } catch (err) {
    console.error('ERR', err.toString());
    if (err.response) console.error('RESPONSE', JSON.stringify(err.response, null, 2));
  }
})();
