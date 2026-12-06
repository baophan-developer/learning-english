import type { FillBlankQuestion } from "@/features/exercises";
import type { Template } from "../../types";

const defaultQuestions: FillBlankQuestion[] = [
    {
        id: "parts-of-speech-q01",
        type: "fill-blank",
        prompt: "She is a very ___ singer with a wonderful voice. (TALENT)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h01",
                kind: "grammar",
                content: "Từ cần điền đứng trước danh từ singer và sau very.",
            },
        ],
        explanation:
            "talented là tính từ, đứng trước danh từ singer và sau trạng từ very.",
        blanks: [{ id: "parts-of-speech-b01", answers: ["talented"] }],
    },
    {
        id: "parts-of-speech-q02",
        type: "fill-blank",
        prompt: "We need to find a ___ to this problem as soon as possible. (SOLVE)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h02",
                kind: "grammar",
                content: "Sau mạo từ a cần một danh từ đếm được số ít.",
            },
        ],
        explanation: "solution là danh từ, đứng sau mạo từ a.",
        blanks: [{ id: "parts-of-speech-b02", answers: ["solution"] }],
    },
    {
        id: "parts-of-speech-q03",
        type: "fill-blank",
        prompt: "He drove so ___ that he almost caused an accident. (CARE)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h03",
                kind: "grammar",
                content: "Từ cần bổ nghĩa cho động từ drove.",
            },
        ],
        explanation:
            "carelessly là trạng từ bổ nghĩa cho drove và phù hợp với ngữ cảnh tiêu cực.",
        blanks: [{ id: "parts-of-speech-b03", answers: ["carelessly"] }],
    },
    {
        id: "parts-of-speech-q04",
        type: "fill-blank",
        prompt: "The company is looking for someone with good ___ skills. (COMMUNICATE)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h04",
                kind: "grammar",
                content: "Từ cần điền tạo thành cụm danh từ communication skills.",
            },
        ],
        explanation: "communication là danh từ trong cụm communication skills.",
        blanks: [{ id: "parts-of-speech-b04", answers: ["communication"] }],
    },
    {
        id: "parts-of-speech-q05",
        type: "fill-blank",
        prompt: "___, the weather was fine during our entire vacation. (LUCK)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h05",
                kind: "grammar",
                content: "Trạng từ đứng đầu câu và ngăn cách bằng dấu phẩy.",
            },
        ],
        explanation: "Luckily là trạng từ bổ nghĩa cho cả mệnh đề.",
        blanks: [{ id: "parts-of-speech-b05", answers: ["Luckily", "luckily"] }],
    },
    {
        id: "parts-of-speech-q06",
        type: "fill-blank",
        prompt: "English is an ___ language used all over the world. (NATION)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h06",
                kind: "grammar",
                content: "Từ cần điền đứng trước danh từ language.",
            },
        ],
        explanation: "international là tính từ đứng trước danh từ language.",
        blanks: [{ id: "parts-of-speech-b06", answers: ["international"] }],
    },
    {
        id: "parts-of-speech-q07",
        type: "fill-blank",
        prompt: "You should eat more vegetables to improve your ___. (HEALTHY)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h07",
                kind: "grammar",
                content: "Sau tính từ sở hữu your cần một danh từ.",
            },
        ],
        explanation: "health là danh từ đứng sau tính từ sở hữu your.",
        blanks: [{ id: "parts-of-speech-b07", answers: ["health"] }],
    },
    {
        id: "parts-of-speech-q08",
        type: "fill-blank",
        prompt: "The children were very ___ about the upcoming trip to the zoo. (EXCITE)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h08",
                kind: "grammar",
                content: "Dùng tính từ đuôi -ed để mô tả cảm xúc của người.",
            },
        ],
        explanation: "excited là tính từ đuôi -ed, mô tả cảm xúc của the children.",
        blanks: [{ id: "parts-of-speech-b08", answers: ["excited"] }],
    },
    {
        id: "parts-of-speech-q09",
        type: "fill-blank",
        prompt: "Thank you for your ___; it really helped me a lot. (KIND)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h09",
                kind: "grammar",
                content: "Sau tính từ sở hữu your cần một danh từ chỉ phẩm chất.",
            },
        ],
        explanation: "kindness là danh từ đứng sau your.",
        blanks: [{ id: "parts-of-speech-b09", answers: ["kindness"] }],
    },
    {
        id: "parts-of-speech-q10",
        type: "fill-blank",
        prompt: "My brother wants to become a ___ when he grows up. (SCIENCE)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h10",
                kind: "grammar",
                content: "Sau mạo từ a cần danh từ chỉ nghề nghiệp.",
            },
        ],
        explanation: "scientist là danh từ chỉ người làm khoa học.",
        blanks: [{ id: "parts-of-speech-b10", answers: ["scientist"] }],
    },
    {
        id: "parts-of-speech-q11",
        type: "fill-blank",
        prompt: "This book provides a lot of useful ___ about ancient history. (INFORM)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h11",
                kind: "grammar",
                content: "Sau useful và a lot of cần danh từ không đếm được.",
            },
        ],
        explanation: "information là danh từ không đếm được.",
        blanks: [{ id: "parts-of-speech-b11", answers: ["information"] }],
    },
    {
        id: "parts-of-speech-q12",
        type: "fill-blank",
        prompt: "He spoke ___ to the audience, showing no signs of nervousness. (CONFIDENT)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h12",
                kind: "grammar",
                content: "Từ cần bổ nghĩa cho động từ spoke.",
            },
        ],
        explanation: "confidently là trạng từ bổ nghĩa cho spoke.",
        blanks: [{ id: "parts-of-speech-b12", answers: ["confidently"] }],
    },
    {
        id: "parts-of-speech-q13",
        type: "fill-blank",
        prompt: "Air ___ is one of the biggest issues in big cities today. (POLLUTE)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h13",
                kind: "grammar",
                content: "Từ cần điền tạo thành chủ ngữ Air pollution.",
            },
        ],
        explanation: "pollution là danh từ trong cụm Air pollution.",
        blanks: [{ id: "parts-of-speech-b13", answers: ["pollution"] }],
    },
    {
        id: "parts-of-speech-q14",
        type: "fill-blank",
        prompt: "It is ___ to drive without a seatbelt. (LEGAL)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h14",
                kind: "grammar",
                content: "Sau động từ to be is cần một tính từ.",
            },
        ],
        explanation: "illegal là tính từ mang nghĩa phủ định phù hợp với ngữ cảnh.",
        blanks: [{ id: "parts-of-speech-b14", answers: ["illegal"] }],
    },
    {
        id: "parts-of-speech-q15",
        type: "fill-blank",
        prompt: "The movie was so ___ that I fell asleep halfway through. (BORE)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h15",
                kind: "grammar",
                content: "Dùng tính từ đuôi -ing để mô tả tính chất của sự vật.",
            },
        ],
        explanation: "boring mô tả tính chất của bộ phim.",
        blanks: [{ id: "parts-of-speech-b15", answers: ["boring"] }],
    },
    {
        id: "parts-of-speech-q16",
        type: "fill-blank",
        prompt: "We must take action to ___ the environment. (PROTECTION)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h16",
                kind: "grammar",
                content: "Sau to trong cấu trúc chỉ mục đích cần động từ nguyên mẫu.",
            },
        ],
        explanation: "protect là động từ nguyên mẫu đứng sau to.",
        blanks: [{ id: "parts-of-speech-b16", answers: ["protect"] }],
    },
    {
        id: "parts-of-speech-q17",
        type: "fill-blank",
        prompt: "Her ___ made everyone in the room feel comfortable. (FRIEND)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h17",
                kind: "grammar",
                content: "Từ cần điền làm chủ ngữ sau tính từ sở hữu Her.",
            },
        ],
        explanation: "friendliness là danh từ chỉ sự thân thiện.",
        blanks: [{ id: "parts-of-speech-b17", answers: ["friendliness"] }],
    },
    {
        id: "parts-of-speech-q18",
        type: "fill-blank",
        prompt: "Technological ___ have changed the way we live and work. (DEVELOP)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h18",
                kind: "grammar",
                content: "Sau tính từ Technological và trước have cần danh từ số nhiều.",
            },
        ],
        explanation: "developments là danh từ số nhiều làm chủ ngữ của câu.",
        blanks: [{ id: "parts-of-speech-b18", answers: ["developments"] }],
    },
    {
        id: "parts-of-speech-q19",
        type: "fill-blank",
        prompt: "She always dresses ___ when she goes to important meetings. (ELEGANT)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h19",
                kind: "grammar",
                content: "Từ cần bổ nghĩa cho động từ dresses.",
            },
        ],
        explanation: "elegantly là trạng từ bổ nghĩa cho dresses.",
        blanks: [{ id: "parts-of-speech-b19", answers: ["elegantly"] }],
    },
    {
        id: "parts-of-speech-q20",
        type: "fill-blank",
        prompt: "The ___ of the new bridge will take about two years. (CONSTRUCT)",
        points: 1,
        hints: [
            {
                id: "parts-of-speech-h20",
                kind: "grammar",
                content: "Sau The và trước of cần một danh từ.",
            },
        ],
        explanation: "construction là danh từ đứng trong cấu trúc The construction of...",
        blanks: [{ id: "parts-of-speech-b20", answers: ["construction"] }],
    },
];

export const partOfSpeechTemplate: Template = {
    id: "default-parts-of-speech",
    title: "Tổng hợp từ loại trong tiếng Anh",
    description: "Lý thuyết 8 từ loại và 20 bài tập chọn dạng đúng của từ.",
    level: "basic",
    status: "published",
    knowledge: `<h1>Tổng hợp ngữ pháp về từ loại (Parts of Speech)</h1>
<p>Trong tiếng Anh có <strong>8 từ loại chính</strong>. Nắm vững chức năng, vị trí và dấu hiệu nhận biết của từng từ loại là chìa khóa để làm tốt bài tập ngữ pháp và đọc hiểu.</p>
<h2>1. Danh từ (Noun - N)</h2><ul><li><strong>Chức năng:</strong> chỉ người, vật, sự việc, hiện tượng hoặc khái niệm.</li><li><strong>Làm chủ ngữ:</strong> thường đứng đầu câu: <em>Books are very useful.</em></li><li><strong>Làm tân ngữ:</strong> đứng sau động từ hoặc giới từ: <em>I bought a book. She is interested in music.</em></li><li><strong>Đứng sau tính từ/tính từ sở hữu:</strong> <em>a beautiful girl, my car</em>.</li><li><strong>Đứng sau mạo từ, từ chỉ định và từ chỉ số lượng:</strong> <em>a, an, the; this, that, these, those; many, much, some, any, a lot of</em>.</li><li><strong>Hậu tố thường gặp:</strong> <code>-tion, -sion, -ment, -ness, -ity, -er, -or, -ist, -ance, -ence, -ship, -hood</code>.</li></ul>
<h2>2. Động từ (Verb - V)</h2><ul><li><strong>Chức năng:</strong> diễn tả hành động hoặc trạng thái của chủ ngữ.</li><li><strong>Đứng sau chủ ngữ:</strong> <em>She works hard.</em></li><li><strong>Đứng sau trạng từ tần suất:</strong> <em>He often plays football.</em></li><li><strong>Đứng sau động từ khuyết thiếu:</strong> dùng dạng nguyên mẫu sau <em>can, could, will, would, should, may, might, must</em>: <em>You should study harder.</em></li><li><strong>Hậu tố thường gặp:</strong> <code>-ate, -en, -ify, -ise/-ize</code>.</li></ul>
<h2>3. Tính từ (Adjective - Adj)</h2><ul><li><strong>Chức năng:</strong> miêu tả tính chất, đặc điểm hoặc trạng thái của danh từ/đại từ.</li><li><strong>Đứng trước danh từ:</strong> <em>a smart boy</em>.</li><li><strong>Đứng sau linking verbs:</strong> <em>to be, become, get, seem, look, feel, sound, smell, taste</em>: <em>She looks happy.</em></li><li><strong>Đứng sau đại từ bất định:</strong> <em>something, anything, nothing, someone</em>: <em>I want to drink something cold.</em></li><li><strong>Hậu tố thường gặp:</strong> <code>-ful, -less, -able, -ible, -ous, -ive, -ic, -al, -y, -ed, -ing</code>.</li></ul>
<h2>4. Trạng từ (Adverb - Adv)</h2><ul><li><strong>Chức năng:</strong> bổ nghĩa cho động từ, tính từ, trạng từ khác hoặc cả câu.</li><li><strong>Trước/sau động từ thường:</strong> <em>He runs quickly. She carefully opened the box.</em></li><li><strong>Trước tính từ/trạng từ khác:</strong> <em>It is extremely hot today.</em></li><li><strong>Đầu câu:</strong> ngăn cách bằng dấu phẩy để bổ nghĩa cho cả câu: <em>Fortunately, nobody was injured.</em></li><li><strong>Dấu hiệu:</strong> thường thêm <code>-ly</code> vào tính từ: <em>quick → quickly, happy → happily</em>.</li><li><strong>Ngoại lệ:</strong> <em>friendly, lovely, lonely, daily, weekly</em> là tính từ dù có <code>-ly</code>; <em>fast, hard, well, late, early</em> là trạng từ không có <code>-ly</code>.</li></ul>
<h2>5. Đại từ (Pronoun - Pron)</h2><p>Đại từ thay thế cho danh từ để tránh lặp từ.</p><ul><li><strong>Đại từ nhân xưng:</strong> chủ ngữ <em>I, you, we, they, he, she, it</em>; tân ngữ <em>me, you, us, them, him, her, it</em>.</li><li><strong>Đại từ sở hữu:</strong> <em>mine, yours, ours, theirs, his, hers, its</em>.</li><li><strong>Đại từ phản thân:</strong> <em>myself, yourself, ourselves, themselves, himself, herself, itself</em>.</li><li><strong>Đại từ quan hệ:</strong> <em>who, whom, which, whose, that</em>.</li></ul>
<h2>6. Giới từ (Preposition - Prep)</h2><p>Giới từ nối danh từ, đại từ hoặc V-ing với thành phần khác để chỉ thời gian, nơi chốn, phương hướng và nguyên nhân. Ví dụ: <em>in, on, at, under, between, with, without, for, since, during, because of, despite</em>. <strong>Quy tắc vàng:</strong> sau giới từ luôn là danh từ/cụm danh từ hoặc V-ing.</p>
<h2>7. Liên từ (Conjunction - Conj)</h2><p>Liên từ nối các từ, cụm từ hoặc mệnh đề.</p><ul><li><strong>Liên từ kết hợp (FANBOYS):</strong> <em>for, and, nor, but, or, yet, so</em>.</li><li><strong>Liên từ phụ thuộc:</strong> <em>because, although, though, if, unless, while, when, until, since</em>.</li><li><strong>Liên từ tương quan:</strong> <em>both...and, either...or, neither...nor, not only...but also</em>.</li></ul>
<h2>8. Thán từ (Interjection)</h2><p>Thán từ biểu lộ cảm xúc đột ngột như ngạc nhiên, vui mừng, đau đớn hoặc tức giận; thường đứng độc lập và có dấu chấm than. Ví dụ: <em>Oh!, Wow!, Ouch!, Hurray!, Oops!</em>.</p>
<h2>Mẹo làm bài</h2><ol><li>Xác định vị trí của chỗ trống trong câu.</li><li>Nhìn từ đứng trước và sau để đoán từ loại cần dùng.</li><li>Kiểm tra số ít/số nhiều, thì và ý nghĩa của câu.</li></ol>`,
    questions: defaultQuestions,
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
