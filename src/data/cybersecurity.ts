import { Question } from "./types";

export const cybersecurityQuestions: Question[] = [
    {
        id: 1,
        text: "What is 'Phishing'?",
        options: ["Fishing for compliments", "A fraudulent attempt to obtain sensitive information", "Testing network speed", "Encrypting data"],
        correctAnswer: 1,
        explanation: "Phishing is a type of social engineering where an attacker sends a fraudulent message designed to trick a human victim into revealing sensitive information."
    },
    {
        id: 2,
        text: "What acts as a barrier between a trusted and an untrusted network?",
        options: ["Router", "Switch", "Firewall", "Modem"],
        correctAnswer: 2,
        explanation: "A firewall acts as a protective barrier/filter."
    },
    {
        id: 3,
        text: "What does SSL stand for?",
        options: ["Secure Sockets Layer", "Secure Standard Language", "Super Safe Layer", "System Security Level"],
        correctAnswer: 0,
        explanation: "SSL (Secure Sockets Layer) is a protocol for establishing authenticated and encrypted links between networked computers."
    },
    {
        id: 4,
        text: "Which is a strong password practice?",
        options: ["Using 'password123'", "Using your birthdate", "Using a long mix of chars, numbers, and symbols", "Reusing passwords"],
        correctAnswer: 2,
        explanation: "Strong passwords should be long, complex, and unique."
    },
    {
        id: 5,
        text: "What is 'Malware'?",
        options: ["Malicious Hardware", "Malicious Software", "Mail Aware", "Manual Ware"],
        correctAnswer: 1,
        explanation: "Malware is any software intentionally designed to cause disruption to a computer, server, client, or computer network."
    },
    {
        id: 6,
        text: "What is a 'Zero-Day' vulnerability?",
        options: ["A vulnerability known for 0 days (just discovered)", "A vulnerability with 0 risk", "A vulnerability fixed 0 days ago", "A vulnerability that affects 0 users"],
        correctAnswer: 0,
        explanation: "A zero-day vulnerability is a flaw in software, hardware or firmware that is unknown to the party or parties responsible for patching or otherwise fixing the flaw."
    },
    {
        id: 7,
        text: "What is 'Ransomware'?",
        options: ["Software that speeds up PC", "Malware that encrypts data and demands payment", "Free antivirus", "Backend software"],
        correctAnswer: 1,
        explanation: "Ransomware is a type of malware from cryptovirology that threatens to publish the victim's data or perpetually block access to it unless a ransom is paid."
    },
    {
        id: 8,
        text: "What does 2FA stand for?",
        options: ["Two-Factor Authentication", "Two-Fast Access", "To-For All", "Two-File Access"],
        correctAnswer: 0,
        explanation: "2FA adds a second layer of security to your account."
    },
    {
        id: 9,
        text: "Which is an example of Social Engineering?",
        options: ["DDoS attack", "Pretexting", "SQL Injection", "Buffer Overflow"],
        correctAnswer: 1,
        explanation: "Pretexting is a social engineering technique where an attacker creates a fabricated scenario to steal information."
    },
    {
        id: 10,
        text: "What is encryption?",
        options: ["Deleting data", "Compressing data", "Encoding data to prevent unauthorized access", "Backing up data"],
        correctAnswer: 2,
        explanation: "Encryption is the process of converting information or data into a code, especially to prevent unauthorized access."
    },
    {
        id: 11,
        text: "What is a 'Botnet'?",
        options: ["A robot network", "A network of infected computers controlled by an attacker", "A fast internet", "A secure network"],
        correctAnswer: 1,
        explanation: "A botnet is a number of Internet-connected devices, each of which is running one or more bots."
    },
    {
        id: 12,
        text: "What does 'CIA' triad stand for in security?",
        options: ["Confidentiality, Integrity, Availability", "Central Intelligence Agency", "Control, Integrity, Access", "Computer Internet Access"],
        correctAnswer: 0,
        explanation: "The CIA triad is a model designed to guide policies for information security within an organization."
    },
    {
        id: 13,
        text: "What is a 'White Hat' hacker?",
        options: ["Malicious hacker", "Ethical hacker", "Beginner hacker", "Government hacker"],
        correctAnswer: 1,
        explanation: "White hat hackers use their skills to improve security by exposing vulnerabilities before malicious hackers (black hats) can detect and exploit them."
    },
    {
        id: 14,
        text: "What is 'DDoS'?",
        options: ["Distributed Denial of Service", "Direct Data on Server", "Digital Defense of System", "Data Domain of Service"],
        correctAnswer: 0,
        explanation: "A DDoS attack is a malicious attempt to disrupt the normal traffic of a targeted server, service or network by overwhelming the target or its surrounding infrastructure with a flood of Internet traffic."
    },
    {
        id: 15,
        text: "What protocol is secure?",
        options: ["HTTP", "Telnet", "HTTPS", "FTP"],
        correctAnswer: 2,
        explanation: "HTTPS (Hypertext Transfer Protocol Secure) is an extension of the Hypertext Transfer Protocol (HTTP) and is used for secure communication over a computer network."
    }
];
