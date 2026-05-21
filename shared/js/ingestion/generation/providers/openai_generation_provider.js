require('dotenv').config();

const OpenAI =
  require('openai');

const client =
  new OpenAI({

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

async function generateText({

  prompt
}) {

  if (!prompt) {

    throw new Error(
      'Prompt is required'
    );
  }

  const completion =
    await client.chat.completions.create({

      model:
        'gpt-4o-mini',

      messages: [

        {
          role: 'user',

          content:
            prompt
        }
      ],

      temperature: 0.2
    });

  return {

    text:
      completion
        .choices[0]
        .message
        .content,

    provider:
      'openai',

    model:
      'gpt-4o-mini'
  };
}

module.exports = {

  generateText
};
