export interface DriveFormFile {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
}

export interface GoogleFormItem {
  itemId?: string;
  title?: string;
  description?: string;
  questionItem?: {
    question?: {
      questionId?: string;
      required?: boolean;
      choiceQuestion?: {
        type?: string;
        options?: Array<{ value?: string }>;
      };
      textQuestion?: {
        paragraph?: boolean;
      };
    };
  };
}

export interface GoogleFormData {
  formId: string;
  info?: {
    title?: string;
    description?: string;
    documentTitle?: string;
  };
  responderUri?: string;
  items?: GoogleFormItem[];
}

export interface GoogleFormResponseAnswer {
  questionId?: string;
  textAnswers?: {
    answers?: Array<{ value?: string }>;
  };
}

export interface GoogleFormResponseItem {
  responseId?: string;
  createTime?: string;
  lastSubmittedTime?: string;
  respondentEmail?: string;
  answers?: Record<string, GoogleFormResponseAnswer>;
}

async function handleApiResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Błąd API Google (${res.status})`;
    try {
      const errData = await res.json();
      if (errData?.error?.message) {
        message = errData.error.message;
      }
    } catch {
      // ignore json parse error
    }
    throw new Error(message);
  }
  return res.json() as Promise<T>;
}

export async function listDriveForms(accessToken: string): Promise<DriveFormFile[]> {
  const query = encodeURIComponent(
    "mimeType='application/vnd.google-apps.form' and trashed=false"
  );
  const fields = encodeURIComponent('files(id,name,modifiedTime,webViewLink)');
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${query}&fields=${fields}&orderBy=modifiedTime%20desc&pageSize=20`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  const data = await handleApiResponse<{ files?: DriveFormFile[] }>(res);
  return data.files ?? [];
}

export async function getGoogleForm(
  accessToken: string,
  formId: string
): Promise<GoogleFormData> {
  const safeFormId = encodeURIComponent(formId.trim());
  const res = await fetch(`https://forms.googleapis.com/v1/forms/${safeFormId}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return handleApiResponse<GoogleFormData>(res);
}

export async function getGoogleFormResponses(
  accessToken: string,
  formId: string
): Promise<GoogleFormResponseItem[]> {
  const safeFormId = encodeURIComponent(formId.trim());
  const res = await fetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}/responses`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  const data = await handleApiResponse<{ responses?: GoogleFormResponseItem[] }>(res);
  return data.responses ?? [];
}

export async function createHefajstosHolidayForm(
  accessToken: string
): Promise<GoogleFormData> {
  const createRes = await fetch('https://forms.googleapis.com/v1/forms', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      info: {
        title: 'Świąteczna Ankieta Zespołu Hefajstos',
        documentTitle: 'Hefajstos — Ankieta Świąteczna',
      },
    }),
  });
  const created = await handleApiResponse<GoogleFormData>(createRes);

  const safeFormId = encodeURIComponent(created.formId.trim());
  const batchRes = await fetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        includeFormInResponse: true,
        requests: [
          {
            updateFormInfo: {
              info: {
                description:
                  'Krótki świąteczny formularz od ekipy ślusarskiej Hefajstos (bramy, ogrodzenia, kuta stal).',
              },
              updateMask: 'description',
            },
          },
          {
            createItem: {
              item: {
                title: 'Co powinno działać najbardziej niezawodnie w te Święta?',
                questionItem: {
                  question: {
                    required: true,
                    choiceQuestion: {
                      type: 'RADIO',
                      options: [
                        { value: 'Dobrze wyregulowana brama dla gości' },
                        { value: 'Solidne ogrodzenie przed konkurencją' },
                        { value: 'Płynna automatyka przy podawaniu sernika' },
                      ],
                    },
                  },
                },
              },
              location: { index: 0 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Twoje imię lub nazwa firmy współpracującej',
                questionItem: {
                  question: {
                    required: false,
                    textQuestion: { paragraph: false },
                  },
                },
              },
              location: { index: 1 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Dopisz własne życzenia lub uwagę dla zespołu Hefajstos',
                questionItem: {
                  question: {
                    required: false,
                    textQuestion: { paragraph: true },
                  },
                },
              },
              location: { index: 2 },
            },
          },
        ],
      }),
    }
  );

  const updated = await handleApiResponse<{ form?: GoogleFormData }>(batchRes);
  return updated.form ?? created;
}

export async function addQuestionToGoogleForm(
  accessToken: string,
  formId: string,
  questionTitle: string,
  insertIndex: number
): Promise<GoogleFormData> {
  const safeFormId = encodeURIComponent(formId.trim());
  const res = await fetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        includeFormInResponse: true,
        requests: [
          {
            createItem: {
              item: {
                title: questionTitle.trim(),
                questionItem: {
                  question: {
                    required: false,
                    textQuestion: { paragraph: false },
                  },
                },
              },
              location: { index: insertIndex },
            },
          },
        ],
      }),
    }
  );
  const data = await handleApiResponse<{ form?: GoogleFormData }>(res);
  if (!data.form) {
    return getGoogleForm(accessToken, formId);
  }
  return data.form;
}

export async function deleteDriveForm(
  accessToken: string,
  formId: string
): Promise<void> {
  const safeFormId = encodeURIComponent(formId.trim());
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${safeFormId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    let message = `Nie udało się usunąć formularza (${res.status})`;
    try {
      const errData = await res.json();
      if (errData?.error?.message) {
        message = errData.error.message;
      }
    } catch {
      // ignore
    }
    throw new Error(message);
  }
}
