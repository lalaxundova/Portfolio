import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import az from "./locales/az/translation.json";
import en from "./locales/en/translation.json";


const savedLanguage = localStorage.getItem("language") || "az";


i18next.use(initReactI18next).init({
    resources: {
        az: {
            translation: az,
        },
        en: {
            translation: en,
        },
    },


    lng: savedLanguage,
    fallbackLng: "az",

    intepolation: {
        escapeValue: false,
    },
});

export default i18next;