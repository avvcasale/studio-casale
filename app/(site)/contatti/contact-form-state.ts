export type ContactFormState = {
  error?: string;
  success?: string;
  values?: {
    name: string;
    email: string;
    message: string;
  };
};
