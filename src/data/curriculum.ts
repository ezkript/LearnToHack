import { Month, ProgressStats } from './curriculum.types';

export const curriculum: Month[] = [
  {
    id: 1,
    month: "Mes 1",
    title: "Fundamentos de Redes y Sistemas",
    objective: "Entender cómo funcionan Internet, redes y sistemas operativos",
    color: "#0066ff",
    weeks: [
      {
        id: 1,
        week: "Semana 1",
        title: "Redes",
        topics: [
          {
            id: 1,
            title: "Teoría: Modelo OSI, TCP/IP, IP, DNS, HTTP/HTTPS",
            type: "teoria",
            completed: false,
            notes: ""
          },
          {
            id: 2,
            title: "Práctica: Instalar Wireshark y capturar tráfico web",
            type: "practica",
            completed: false,
            notes: ""
          }
        ],
        resource: "CompTIA Network+ Free Course (Professor Messer)",
        completed: false
      },
      {
        id: 2,
        week: "Semana 2",
        title: "Redes en acción",
        topics: [
          {
            id: 3,
            title: "Comandos: ping, traceroute, ipconfig/ifconfig, netstat",
            type: "comandos",
            completed: false,
            notes: ""
          },
          {
            id: 4,
            title: "Práctica: Mapeo de red local con Nmap",
            type: "practica",
            completed: false,
            notes: ""
          }
        ],
        resource: "Nmap Network Scanning Basics",
        completed: false
      },
      {
        id: 3,
        week: "Semana 3",
        title: "Linux básico",
        topics: [
          {
            id: 5,
            title: "Comandos: ls, cd, chmod, chown, grep, find",
            type: "comandos",
            completed: false,
            notes: ""
          },
          {
            id: 6,
            title: "Práctica: Instalar Ubuntu en VirtualBox",
            type: "practica",
            completed: false,
            notes: ""
          }
        ],
        resource: "Linux Journey",
        completed: false
      },
      {
        id: 4,
        week: "Semana 4",
        title: "Windows básico",
        topics: [
          {
            id: 7,
            title: "Conceptos: usuarios, permisos, Active Directory básico",
            type: "conceptos",
            completed: false,
            notes: ""
          },
          {
            id: 8,
            title: "Práctica: Instalar Windows Server trial y crear cuentas de usuario",
            type: "practica",
            completed: false,
            notes: ""
          }
        ],
        resource: "Microsoft Learn - Windows Server",
        completed: false
      }
    ]
  },
  {
    id: 2,
    month: "Mes 2",
    title: "Introducción a la Ciberseguridad",
    objective: "Conocer el panorama general y conceptos clave",
    color: "#1e3a8a",
    weeks: [
      {
        id: 5,
        week: "Semana 1",
        title: "Principios",
        topics: [
          {
            id: 9,
            title: "CIA Triad, tipos de amenazas, malware, phishing",
            type: "conceptos",
            completed: false,
            notes: ""
          }
        ],
        resource: "Cybersecurity Essentials – Cisco",
        completed: false
      },
      {
        id: 6,
        week: "Semana 2",
        title: "Seguridad web",
        topics: [
          {
            id: 10,
            title: "OWASP Top 10 (XSS, SQLi, CSRF)",
            type: "conceptos",
            completed: false,
            notes: ""
          },
          {
            id: 11,
            title: "Práctica: probar ataques básicos en DVWA",
            type: "practica",
            completed: false,
            notes: ""
          }
        ],
        resource: "OWASP Top 10 Overview",
        completed: false
      },
      {
        id: 7,
        week: "Semana 3",
        title: "Herramientas básicas",
        topics: [
          {
            id: 12,
            title: "Nmap, Netcat, Burp Suite",
            type: "herramientas",
            completed: false,
            notes: ""
          },
          {
            id: 13,
            title: "Práctica: hacer un escaneo y detectar puertos abiertos",
            type: "practica",
            completed: false,
            notes: ""
          }
        ],
        resource: "Burp Suite Academy",
        completed: false
      },
      {
        id: 8,
        week: "Semana 4",
        title: "Scripts para seguridad",
        topics: [
          {
            id: 14,
            title: "Python básico (requests, sockets)",
            type: "programacion",
            completed: false,
            notes: ""
          },
          {
            id: 15,
            title: "Bash scripting para automatización",
            type: "programacion",
            completed: false,
            notes: ""
          }
        ],
        resource: "Python for Security",
        completed: false
      }
    ]
  },
  {
    id: 3,
    month: "Mes 3",
    title: "Hacking Ético Inicial (Red Team)",
    objective: "Aprender técnicas ofensivas en entornos controlados",
    color: "#dc2626",
    weeks: [
      {
        id: 9,
        week: "Semana 1",
        title: "Reconocimiento",
        topics: [
          {
            id: 16,
            title: "OSINT con herramientas como theHarvester y Google Dorking",
            type: "osint",
            completed: false,
            notes: ""
          }
        ],
        resource: "OSINT Framework",
        completed: false
      },
      {
        id: 10,
        week: "Semana 2",
        title: "Explotación",
        topics: [
          {
            id: 17,
            title: "Uso básico de Metasploit contra Metasploitable 2",
            type: "explotacion",
            completed: false,
            notes: ""
          }
        ],
        resource: "Metasploit Unleashed",
        completed: false
      },
      {
        id: 11,
        week: "Semana 3",
        title: "Web pentesting",
        topics: [
          {
            id: 18,
            title: "SQL Injection y XSS en DVWA",
            type: "web-pentesting",
            completed: false,
            notes: ""
          }
        ],
        resource: "Web Security Academy - PortSwigger",
        completed: false
      },
      {
        id: 12,
        week: "Semana 4",
        title: "Post-explotación",
        topics: [
          {
            id: 19,
            title: "Mantenimiento de acceso, enumeración de privilegios",
            type: "post-exploitacion",
            completed: false,
            notes: ""
          }
        ],
        resource: "Post Exploitation Techniques",
        completed: false
      }
    ]
  },
  {
    id: 4,
    month: "Mes 4",
    title: "Defensa (Blue Team)",
    objective: "Aprender a detectar, responder y prevenir ataques",
    color: "#059669",
    weeks: [
      {
        id: 13,
        week: "Semana 1",
        title: "SIEM",
        topics: [
          {
            id: 20,
            title: "Introducción a Splunk y Wazuh",
            type: "siem",
            completed: false,
            notes: ""
          },
          {
            id: 21,
            title: "Práctica: cargar logs y buscar patrones",
            type: "practica",
            completed: false,
            notes: ""
          }
        ],
        resource: "Splunk Fundamentals",
        completed: false
      },
      {
        id: 14,
        week: "Semana 2",
        title: "Hardening",
        topics: [
          {
            id: 22,
            title: "Configuración segura de Linux y Windows",
            type: "hardening",
            completed: false,
            notes: ""
          }
        ],
        resource: "CIS Benchmarks",
        completed: false
      },
      {
        id: 15,
        week: "Semana 3",
        title: "Respuesta a incidentes",
        topics: [
          {
            id: 23,
            title: "Playbooks básicos (qué hacer ante malware, phishing)",
            type: "incident-response",
            completed: false,
            notes: ""
          }
        ],
        resource: "NIST Cybersecurity Framework",
        completed: false
      },
      {
        id: 16,
        week: "Semana 4",
        title: "Forense digital",
        topics: [
          {
            id: 24,
            title: "Recuperar datos con Autopsy y analizar memoria con Volatility",
            type: "forense",
            completed: false,
            notes: ""
          }
        ],
        resource: "Digital Forensics Fundamentals",
        completed: false
      }
    ]
  },
  {
    id: 5,
    month: "Mes 5",
    title: "Laboratorio propio y CTFs",
    objective: "Aplicar todo lo aprendido en entornos reales",
    color: "#7c3aed",
    weeks: [
      {
        id: 17,
        week: "Semana 1-2",
        title: "Home Lab",
        topics: [
          {
            id: 25,
            title: "Montar un home lab con Kali Linux, Metasploitable y Windows",
            type: "lab",
            completed: false,
            notes: ""
          }
        ],
        resource: "Home Lab Setup Guide",
        completed: false
      },
      {
        id: 18,
        week: "Semana 3-4",
        title: "CTFs",
        topics: [
          {
            id: 26,
            title: "Participar en TryHackMe (ruta 'Pre Security' y 'Jr Penetration Tester')",
            type: "ctf",
            completed: false,
            notes: ""
          },
          {
            id: 27,
            title: "Empezar en Hack The Box (Starting Point)",
            type: "ctf",
            completed: false,
            notes: ""
          }
        ],
        resource: "TryHackMe & Hack The Box",
        completed: false
      }
    ]
  },
  {
    id: 6,
    month: "Mes 6",
    title: "Especialización y perfil profesional",
    objective: "Consolidar y preparar para roles iniciales",
    color: "#f59e0b",
    weeks: [
      {
        id: 19,
        week: "Semana 1-2",
        title: "Especialización",
        topics: [
          {
            id: 28,
            title: "Profundizar en el área que más te interese (Pentesting, Blue Team, Forense)",
            type: "especializacion",
            completed: false,
            notes: ""
          }
        ],
        resource: "Specialized Courses",
        completed: false
      },
      {
        id: 20,
        week: "Semana 3-4",
        title: "Perfil profesional",
        topics: [
          {
            id: 29,
            title: "Documentar todo en un portafolio (GitHub o blog técnico)",
            type: "portafolio",
            completed: false,
            notes: ""
          },
          {
            id: 30,
            title: "Considerar certificaciones: Security+ o eJPT",
            type: "certificacion",
            completed: false,
            notes: ""
          }
        ],
        resource: "Cybersecurity Certifications Guide",
        completed: false
      }
    ]
  }
];

export const getProgressStats = (curriculumData: Month[] = curriculum): ProgressStats => {
  let totalTopics = 0;
  let completedTopics = 0;
  let totalWeeks = 0;
  let completedWeeks = 0;

  curriculumData.forEach(month => {
    month.weeks.forEach(week => {
      totalWeeks++;
      if (week.completed) completedWeeks++;
      
      week.topics.forEach(topic => {
        totalTopics++;
        if (topic.completed) completedTopics++;
      });
    });
  });

  return {
    totalTopics,
    completedTopics,
    totalWeeks,
    completedWeeks,
    topicProgress: Math.round((completedTopics / totalTopics) * 100),
    weekProgress: Math.round((completedWeeks / totalWeeks) * 100),
    overallProgress: Math.round(((completedTopics + completedWeeks) / (totalTopics + totalWeeks)) * 100)
  };
};
