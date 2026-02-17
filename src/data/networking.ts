import { Question } from "./types";

export const networkingQuestions: Question[] = [
    {
        id: 1,
        text: "What does IP stand for?",
        options: ["Internet Protocol", "Internal Protocol", "International Protocol", "Intranet Protocol"],
        correctAnswer: 0,
        explanation: "IP stands for Internet Protocol, which is the principal set of rules that govern the formats of data sent over the Internet."
    },
    {
        id: 2,
        text: "Which device is used to connect different networks?",
        options: ["Switch", "Hub", "Router", "Repeater"],
        correctAnswer: 2,
        explanation: "A router connects two or more packet-switched networks or subnetworks."
    },
    {
        id: 3,
        text: "What is the standard port number for HTTP?",
        options: ["21", "25", "80", "443"],
        correctAnswer: 2,
        explanation: "Port 80 is the default port for HTTP traffic."
    },
    {
        id: 4,
        text: "What does DNS stand for?",
        options: ["Domain Name System", "Data Network Service", "Dynamic Network Service", "Domain Network System"],
        correctAnswer: 0,
        explanation: "DNS translates domain names (like google.com) to IP addresses."
    },
    {
        id: 5,
        text: "Which layer of the OSI model deals with physical addressing?",
        options: ["Network Layer", "Data Link Layer", "Physical Layer", "Transport Layer"],
        correctAnswer: 1,
        explanation: "The Data Link Layer (Layer 2) handles physical addressing (MAC addresses)."
    },
    {
        id: 6,
        text: "What is a MAC address?",
        options: ["Media Access Control", "Memory Access Control", "Main Access Control", "Media Access Code"],
        correctAnswer: 0,
        explanation: "A MAC address is a unique identifier assigned to a network interface controller (NIC)."
    },
    {
        id: 7,
        text: "Which protocol is used for sending emails?",
        options: ["HTTP", "FTP", "SMTP", "POP3"],
        correctAnswer: 2,
        explanation: "SMTP (Simple Mail Transfer Protocol) is used for sending emails."
    },
    {
        id: 8,
        text: "What is the difference between TCP and UDP?",
        options: ["TCP is connectionless, UDP is connection-oriented", "TCP is connection-oriented, UDP is connectionless", "Both are connection-oriented", "Both are connectionless"],
        correctAnswer: 1,
        explanation: "TCP provides reliable, ordered, and error-checked delivery (connection-oriented), while UDP is connectionless and faster but less reliable."
    },
    {
        id: 9,
        text: "What does DHCP do?",
        options: ["Resolves domain names", "Assigns IP addresses automatically", "Routes packets", "Encrypts data"],
        correctAnswer: 1,
        explanation: "DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses to devices on a network."
    },
    {
        id: 10,
        text: "What is 'Ping' used for?",
        options: ["Transferring files", "Checking connectivity", "Remote login", "Sending email"],
        correctAnswer: 1,
        explanation: "Ping is a utility used to test the reachability of a host on an IP network."
    },
    {
        id: 11,
        text: "Which cable type uses light to transmit data?",
        options: ["Coaxial", "Twisted Pair", "Fiber Optic", "Ethernet"],
        correctAnswer: 2,
        explanation: "Fiber optic cables transmit data as pulses of light."
    },
    {
        id: 12,
        text: "What is localhost?",
        options: ["Remote server", "Google's IP", "The local computer (127.0.0.1)", "Router's IP"],
        correctAnswer: 2,
        explanation: "Localhost usually refers to the computer that the program is running on, with IP 127.0.0.1."
    },
    {
        id: 13,
        text: "What is the purpose of a firewall?",
        options: ["Speed up internet", "Monitor and control network traffic", "Assign IP addresses", "Store data"],
        correctAnswer: 1,
        explanation: "A firewall is a network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules."
    },
    {
        id: 14,
        text: "What does VPN stand for?",
        options: ["Virtual Private Network", "Very Private Network", "Virtual Public Network", "Visual Private Network"],
        correctAnswer: 0,
        explanation: "A VPN extends a private network across a public network, enabling users to send and receive data across shared or public networks."
    },
    {
        id: 15,
        text: "What is latency?",
        options: ["Bandwidth", "Data loss", "Time delay", "Signal strength"],
        correctAnswer: 2,
        explanation: "Latency is the time delay between the cause and the effect of some physical change in the system being observed, often the time for a packet to travel."
    }
];
