
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
    en: {
        translation: {
            navbar: {
                home: "Home",
                about: "About",
                skills: "Skills",
                projects: "Projects",
                experience: "Experience",
                contact: "Contact",
                location: "Agadir/Morocco",
            },
            home: {
                greeting: "Hi, I'm Laila Khartoum",
                role: "Data Analytics & Artificial Intelligence Graduate | Computer Engineering",
                description: "Passionate about web development, data analytics and artificial intelligence.",
                button: "View My Projects"
            },
            about: {
                subtitle: "✦ Open to Opportunities in AI & Data | Industry & R&D",
                role: "Artificial Intelligence & Data Science Developer",
                paragraph1: "I am a graduate in Data Analytics and Artificial Intelligence, with an academic background in Computer Engineering.",
                paragraph2: "I am passionate about Artificial Intelligence, Data Science, Data Analytics, Machine Learning, web development, programming, and new technologies. I enjoy learning, solving problems, and designing useful digital solutions.",
                location: "Agadir/Morocco",
                languages: ["Arabic", "French", "English", "German"],
                studies: "My Studies",
                licence: "Licence in Data Analytics & Artificial Intelligence",
                faculty: "Faculty of Sciences – Agadir",
                dut: "University Diploma of Technology (DUT)",
                computerEngineering: "Computer Engineering – EST Agadir",
                bac: "Baccalaureate in Physical Sciences",
                school: "Lycée Ibn Zohr – Agadir"
            },

            skills: {
                subtitle: "WHAT I CAN DO",
                heading: "My",
                title: "Skills",
                programming: "Programming Languages",
                web: "Web Development",
                mobile: "Mobile Development",
                databases: "Databases",
                design: "UI/UX Design & Creativity",
                personal: "Personal Skills",

                dataAI: "Data Analytics & AI",
                dataAnalytics: "Data Analytics",
                artificialIntelligence: "Artificial Intelligence",
                dataProcessing: "Data Processing",

                uiDesign: "UI Design",
                uxDesign: "UX Design",
                prototyping: "Prototyping",
                digitalDesign: "Digital Design",
                drawing: "Drawing",
                creativity: "Creativity",

                teamwork: "Teamwork",
                groupCollaboration: "Group Collaboration",
                communication: "Communication",
                problemSolving: "Problem Solving",
                adaptability: "Adaptability",
                timeManagement: "Time Management",
                organization: "Organization",
                selfLearning: "Self-Learning",
                perseverance: "Perseverance",
                attentionToDetail: "Attention to Detail"
            },

            projects: {
                subtitle: "MY WORK",
                heading: "My",
                title: "Projects",
                description: "Here are some of the projects I have worked on during my academic journey.",

                items: {
                    taghazout: {
                        category: "E-commerce Website",
                        description: "A web platform dedicated to showcasing and selling local products from the Taghazout region."
                    },
                    beauty: {
                        category: "E-commerce Website",
                        description: "A beauty e-commerce website developed with WordPress, designed to showcase beauty products and provide users with a smooth and user-friendly online shopping experience."
                    },
                    bags: {
                        category: "UI/UX Design — Mobile Application",
                        description: "Design of a mobile shopping application dedicated to bags, created using Figma. Focused on user interface and visual experience."
                    },
                      lela: {
                        category: "UI/UX Design — Mobile Application",
                        description: "Design of a modern mobile shopping application for fashion accessories, including bags, jewelry, watches, and sunglasses. Created using Figma, with a focus on user interface (UI) and user experience (UX)."
                    }
                }
            },
            contact: {
                title: "Contact Me",
                button: "Send Message"
            },
            experience: {
                subtitle: "MY JOURNEY",
                heading: "Professional",
                title: "Experience",
                description: "My internships and professional experiences that helped me develop my technical and personal skills.",
                type: "Internship",

                items: {
                    inticsolutions: {
                        position: "Final Year Internship",
                        description: "Participated in a final-year internship focused on web development and the implementation of a digital project. Collaborated with a team to develop an e-commerce platform called Taghazout Market."
                    },

                    smartSoluce: {
                        position: "Observation Internship",
                        description: "Discovered the professional environment and gained an introduction to web development, WordPress and digital content creation."
                    }
                }
            },

        }
    },

    fr: {
        translation: {
            navbar: {
                home: "Accueil",
                about: "À propos",
                skills: "Compétences",
                projects: "Projets",
                experience: "Expérience",
                contact: "Contact",
                location: "Agadir/Maroc",
            },
            home: {
                greeting: "Bonjour, je suis Laila Khartoum",
                role: "Développeuse en Intelligence Artificielle & Data Science",
                description: "Passionnée par le développement web, l'analyse des données et l'intelligence artificielle.",
                button: "Voir mes projets"
            },
            about: {
                subtitle: "✦ Disponible pour des opportunités en IA & Data | Industrie & R&D ",
                role: "Développeuse en Intelligence Artificielle & Data Science",
                paragraph1: "Je suis diplômée en Analyse de Données et Intelligence Artificielle, avec une formation antérieure en Génie Informatique.",
                paragraph2: "Je suis passionnée par l'intelligence artificielle, la science des données, l'analyse de données, le Machine Learning, le développement web, la programmation et les nouvelles technologies. J'aime apprendre, résoudre des problèmes et concevoir des solutions numériques utiles.",
                location: "Agadir/Maroc",
                languages: ["Arabe", "Français", "Anglais", "Allemand"],
                studies: "Mon parcours académique",
                licence: "Licence en Analytique des Données et Intelligence Artificielle",
                faculty: "Faculté des Sciences – Agadir",
                dut: "Diplôme Universitaire de Technologie (DUT)",
                computerEngineering: "Génie Informatique – EST Agadir",
                bac: "Baccalauréat en Sciences Physiques",
                school: "Lycée Ibn Zohr – Agadir"
            },


            skills: {
                subtitle: "CE QUE JE SAIS FAIRE",
                heading: "Mes",
                title: "Compétences",
                programming: "Langages de programmation",
                web: "Développement Web",
                mobile: "Développement Mobile",
                databases: "Bases de données",
                design: "Design UI/UX & Créativité",
                personal: "Compétences personnelles",

                dataAI: "Analyse des Données & Intelligence Artificielle",
                dataAnalytics: "Analyse des données",
                artificialIntelligence: "Intelligence artificielle",
                dataProcessing: "Traitement des données",
                                
                uiDesign: "Design d'interface utilisateur",
                uxDesign: "Expérience utilisateur",
                prototyping: "Prototypage",
                digitalDesign: "Design numérique",
                drawing: "Dessin",
                creativity: "Créativité",

                teamwork: "Travail d'équipe",
                groupCollaboration: "Collaboration en groupe",
                communication: "Communication",
                problemSolving: "Résolution de problèmes",
                adaptability: "Adaptabilité",
                timeManagement: "Gestion du temps",
                organization: "Organisation",
                selfLearning: "Autonomie et autoformation",
                perseverance: "Persévérance",
                attentionToDetail: "Sens du détail"
            },

            projects: {
                subtitle: "MES RÉALISATIONS",
                heading: "Mes",
                title: "Projets",
                description: "Voici quelques projets que j'ai réalisés au cours de mon parcours académique.",

                items: {
                    taghazout: {
                        category: "Site E-commerce",
                        description: "Une plateforme web dédiée à la présentation et à la vente de produits locaux de la région de Taghazout."
                    },
                    beauty: {
                        category: "Site E-commerce",
                        description: "Un site e-commerce dédié aux produits de beauté, développé avec WordPress. Il permet de présenter des produits et d'offrir une expérience d'achat en ligne simple et agréable."
                    },
                    bags: {
                        category: "Design UI/UX — Application Mobile",
                        description: "Conception d'une application mobile de shopping dédiée aux sacs, réalisée avec Figma. Le projet met l'accent sur l'interface utilisateur et l'expérience visuelle."
                    },
                    lela: {
                        category: "Design UI/UX — Application Mobile",
                        description: "Conception d'une application mobile moderne dédiée au shopping d'accessoires de mode, notamment les sacs, les bijoux, les montres et les lunettes de soleil. Réalisée avec Figma, avec un accent particulier sur l'interface utilisateur (UI) et l'expérience utilisateur (UX)."
                    }

                }
            },
            contact: {
                title: "Me contacter",
                button: "Envoyer un message"
            },
            experience: {
                subtitle: "MON PARCOURS",
                heading: "Expérience",
                title: "Professionnelle",
                description: "Mes stages et expériences professionnelles m'ont permis de développer mes compétences techniques et personnelles.",
                type: "Stage",

                items: {
                    inticsolutions: {
                        position: "Stage de fin d'études",
                        description: "Participation à un stage de fin d'études axé sur le développement web et la réalisation d'un projet numérique. Collaboration avec une équipe pour développer une plateforme e-commerce appelée Taghazout Market."
                    },

                    smartSoluce: {
                        position: "Stage d'observation",
                        description: "Découverte du milieu professionnel et initiation au développement web, à WordPress et à la création de contenu numérique."
                    }
                }
            },

        }
    },
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: "en",
        fallbackLng: "en",
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
