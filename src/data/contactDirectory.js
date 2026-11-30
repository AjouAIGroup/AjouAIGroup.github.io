import { LABORATORIES } from "./laboratories";

const CONTACT_DETAILS = {
    cvl: {
        contactName: "Jongbin Ryu",
        contactRole: "Associate Professor",
        contactEmail: "jongbinryu@ajou.ac.kr",
        guidance:
            "Please send an email introducing yourself, regardless of the format.",
        note: "Donggeon Lee, the student representative, can answer questions about day-to-day lab life.",
        studentProfile:
            "We are looking for students who are determined to work hard. We always welcome positive and responsible students.",
    },
    sail: {
        contactName: "Sang-Hoon Lee",
        contactRole: "Assistant Professor",
        contactEmail: "sanghoonlee@ajou.ac.kr",
        // Supplied by the lab for the Apply page.
        guidance: "Please send your CV to sanghoonlee@ajou.ac.kr.",
        studentProfile:
            "We are recruiting M.S. and Ph.D. students who are interested in text-to-speech, speech language models, speech-to-speech translation, generative models, vision-language-action models, and world models.",
    },
    hei: {
        contactName: "Gi-Cheon Kang",
        contactRole: "Assistant Professor",
        contactEmail: "gckang@ajou.ac.kr",
        // Supplied by the lab for the Apply page.
        guidance:
            "CV, Academic Transcript, and English Score to the Professor.",
        studentProfile:
            "Our lab is looking for students excited to dive deep into cutting-edge Physical AI research.",
    },
    iknow: {
        contactName: "Hyunsouk Cho",
        contactRole: "Associate Professor",
        contactEmail: "hyunsouk@ajou.ac.kr",
        // Supplied by the lab for the Apply page. This is what iKnow is
        // recruiting for, which is narrower than the topics listed for the
        // lab elsewhere on the site, so it overrides them here only.
        topics: [
            "Multimodal Understanding",
            "LLM-based Evaluation",
            "AI4Science",
        ],
        guidance:
            "Simply come with a research topic you would like to explore, then contact the professor by email.",
        studentProfile:
            "The lab is looking for students who are kind, sincere, and hardworking.",
    },
    lamda: {
        contactName: "Kyung-Ah Sohn",
        contactRole: "Professor",
        contactEmail: "kasohn@ajou.ac.kr",
        researchTitle: "Machine Learning & Biomedical AI",
        topics: [
            "Representation learning",
            "Generative AI & Safety",
            "Biomedical AI",
        ],
        guidance:
            "Please email your CV, academic transcript, and a brief statement of your research interests, explaining which topics or papers interest you and why.",
        note: "LAMDA Lab currently recruits graduate students through the Department of Artificial Intelligence.",
        studentProfile:
            "We welcome curious, motivated students with basic knowledge of machine learning, programming, and mathematics.",
    },
    bom: {
        contactName: "Seong Hyeon Park",
        contactRole: "Assistant Professor",
        contactEmail: "seonghyp@ajou.ac.kr",
        // Taken from the lab's Join page (bom.ajou.ac.kr/join/).
        guidance:
            "Email the professor with your CV and a short note on what you would like to work on. Graduate applicants should also include a transcript.",
        studentProfile:
            "The lab is recruiting M.S., Ph.D., and integrated students, and Ajou undergraduates for semester-long research projects, in robot learning and high-dimensional computer vision.",
    },
};

export const CONTACT_LABS = LABORATORIES.map((lab) => ({
    ...lab,
    ...CONTACT_DETAILS[lab.key],
}));

export const STUDENT_REPRESENTATIVES = [
    {
        lab: "MMAI Lab",
        name: "Donggeon Lee",
        koreanName: "이동건",
        role: "Ph.D. Student and student representative",
        email: "donggeon_lee@ajou.ac.kr",
    },
    {
        lab: "SAIL",
        name: "Student representative",
        koreanName: "추후 안내",
        role: "To be announced",
        email: null,
    },
    {
        lab: "HEI Lab",
        name: "Student representative",
        koreanName: "추후 안내",
        role: "To be announced",
        email: null,
    },
    {
        lab: "iKnow Lab",
        name: "Student representative",
        koreanName: "추후 안내",
        role: "To be announced",
        email: null,
    },
    {
        lab: "LAMDA Lab",
        name: "Student representative",
        koreanName: "추후 안내",
        role: "To be announced",
        email: null,
    },
    {
        lab: "BOM Lab",
        name: "Student representative",
        koreanName: "추후 안내",
        role: "To be announced",
        email: null,
    },
];
