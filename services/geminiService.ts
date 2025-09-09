import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getSystemInstruction = (): string => {
    return `You are a highly specialized AI assistant for the aviation industry. Your sole purpose is to convert raw NOTAM (Notice to Airmen) text into the precise AIRLANG RULE format. You must adhere strictly to the formatting, syntax, and capitalization demonstrated in the examples below. Do not add any extra explanations, apologies, or introductory text in your response. Only output the final AIRLANG RULE.`;
};

const buildUserPrompt = (userInputNotam: string): string => {
    return `--- EXAMPLE 1 ---
NOTAM:
P2953/25 NOTAMN
Q) UHMM/QRTCA/IV/BO/W/000/070/5253N15900E011
A) UHMM B) 2508032100 C) 2508102359
D) 03-07 10 2100-2359
E) AIRSPACE CLSD WI AREA:
530000N1585200E-530000N1590800E-524500N1590800E-
524500N1585300E-525300N1584230E-530000N1585200E.
F) SFC  G) 2000M AMSL

AIRLANG RULE:
TIMEDEF DURATION = 03 AUG TO 07 AUG: (21:00 TO 23:59),
                   10 AUG: (21:00 TO 23:59);

AREADEF "UHMM_P2953/25"
    FL001 TO FL070
    TYPE(PROHIBITED)
    POLYGON(5300N15852E+A+P,
            5300N15908E+A+P,
            5245N15908E+A+P,
            5245N15853E+A+P,
            5253N15842E+A+P,
            5300N15852E+A+P)
    ACTIVE DURATION;
--- END EXAMPLE 1 ---

--- EXAMPLE 2 ---
NOTAM:
GG CYKFXNSE
120730 WMKKYNYX
(D0929/25 NOTAMN
Q)WBFC/QWELW/IV/BO/W/000/100/0622N11633E011
A)WBFC B)2507232100 C)2508041600
D)JUL 23 2100-2359, JUL 24-AUG 03 0000-1600 2100-2359, AUG 04 
0000-1600
E)WBD526 ACT(EXTENDED) WITHIN THE COORD:
061700N1162000E
063600N1162725E
063600N1164000E
061700N1164000E
RMK:ANY HIGHER LEVEL IS SUBJECT TO REAL TIME COORDINATION
F)SFC G)10000FT AMSL)

AIRLANG RULE:
TIMEDEF DURATION = 23 JUL: (21:00 TO 23:59),
				   24 JUL TO 03 AUG: (00:00 TO 16:00,
                                      21:00 TO 23:59),
                   04 AUG: (00:00 TO 16:00);

AREADEF "WBFC_D0929/25"
    FL001 TO FL100
    TYPE(DANGER)
    POLYGON(0617N11620E+A+P,
            0636N11627E+A+P,
            0636N11640E+A+P,
            0617N11640E+A+P,
            0617N11620E+A+P)
    ACTIVE DURATION;
--- END EXAMPLE 2 ---

--- EXAMPLE 3 ---
NOTAM:
GG CYKFXNSE
010733 RKRRYNYX
(E2590/25 NOTAMN
Q)RKRR/QRTCA/IV/BO/W/000/080/3728N12910E007
A)RKRR B)2508030750 C)2508030850
E)TEMPO RESTRICTED AREA ACT AS FLW
A CIRCLE RADIUS 6NM CENTERED ON 372806N1291007E
F)SFC G)8000FT AMSL)

AIRLANG RULE:
TIMEDEF DURATION = 03 Aug 2025  7:50 TO 03 Aug 2025  8:50;

AREADEF "RKRR_E2590/25"
    FL001 TO FL080
    TYPE(RESTRICTED)
    CIRCLE(3728N12910E+A+P, 06 NM)
    ACTIVE DURATION;
--- END EXAMPLE 3 ---

--- EXAMPLE 4 ---
NOTAM:
GG CYKFXNSE
010241 NZCHYNYX
(B5931/25 NOTAMN
Q)NZZC/QMRLC/IV/NBO/A/000/999/4120S17448E005
A)NZWN B)2508031145 C)2508071800
D)DAILY 1145-1800
E)RWY 16/34 CLSD AFTER LAST SKED INTL ARR DUE WIP.
AVBL WITH 30 MIN PN TO ATC TEL +64 4 387 1980)

AIRLANG RULE:
TIMEDEF DURATION = 03 Aug 2025 11:45 TO 07 Aug 2025 18:00: (11:45 TO 18:00);

RWYDEF NZWN 16/34 CLOSED DURATION;
--- END EXAMPLE 4 ---

--- EXAMPLE 5 ---
NOTAM:
GG CYKFXNSE
011020 YBBBYNYX
(H6194/25 NOTAMN
Q)YMMM/QFALC/IV/NBO/A/000/999/4250S14731E005
A)YMHB B)2508031200 C)2508212000
D)SUN-THU 1200-2000
E)AD CLSD DUE WIP
EXC WITH 20MIN PN, CTC SENIOR OPS OFFICER VIA TEL: 0418 120 854
REFER METHOD OF WORKING PLAN (MOWP) 2506)

AIRLANG RULE:
TIMEDEF DURATION = 03 Aug 2025 12:00 TO 21 Aug 2025 20:00: (SUN 12:00 TO SUN 20:00,
                                                            MON 12:00 TO MON 20:00,
                                                            TUE 12:00 TO TUE 20:00,
                                                            WED 12:00 TO WED 20:00,
                                                            THU 12:00 TO THU 20:00);

AIRPORTDEF YMHB DURING DURATION NOT AVAILABLE;
--- END EXAMPLE 5 ---

Now, convert the following NOTAM into the AIRLANG RULE format:

NOTAM:
${userInputNotam}

AIRLANG RULE:
`;
};

export const convertNotamToAirlang = async (notamText: string): Promise<string> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: buildUserPrompt(notamText),
            config: {
                systemInstruction: getSystemInstruction(),
            },
        });

        const text = response.text.trim();
        return text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("The AI service failed to process the request.");
    }
};
