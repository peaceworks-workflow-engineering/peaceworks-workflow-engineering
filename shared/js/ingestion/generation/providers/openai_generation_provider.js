require('dotenv').config();

const OpenAI =
  require('openai');

const client =
  new OpenAI({

    apiKey:
      process.env.REMOVEDlT6bKbEmDqQJRlLbhj5i3OujsDlAIDkW05pnaoBtoXDf4G6vTDfLzSUmGlmrGyz5-wplGqLd0FT3BlbkFJEUnEw6EB5sMG7-8qa8tnCUAfIj8mI2X9JYMjNNPoZSVA3oh3qo_UCWNWAKRKJFz59LldyQpLoA
  });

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