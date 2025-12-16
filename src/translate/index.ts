// https://www.npmjs.com/package/translate

import translate from "translate";

interface TranslateOptions {
  to?: string;
  from?: string;
  cache?: number;
  engine?: number;
  key?: string;
  url?: string;
}
export const toTranslate = async (text: string, options?: TranslateOptions) => {
  const result = await translate(text, options);
  console.log('翻译结果', result);
  return result;
};