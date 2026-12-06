import type { MultipleChoiceQuestion } from "@/features/exercises";
import type { Template } from "../../types";

type Option = { text: string; correct?: boolean };

function question(
    number: number,
    prompt: string,
    options: Option[],
    explanation: string,
): MultipleChoiceQuestion {
    return {
        id: `verbs-q${String(number).padStart(2, "0")}`,
        type: "multiple-choice",
        prompt,
        points: 1,
        hints: [
            {
                id: `verbs-h${String(number).padStart(2, "0")}`,
                kind: "grammar",
                content:
                    "Xác định cấu trúc động từ và quy tắc hòa hợp chủ ngữ - động từ trong câu.",
            },
        ],
        explanation,
        options: options.map((option, index) => ({
            id: `verbs-q${String(number).padStart(2, "0")}-o${index + 1}`,
            text: option.text,
            correct: option.correct ?? false,
        })),
    };
}

const questions: MultipleChoiceQuestion[] = [
    question(
        1,
        "My sister avoids ___ fast food because she wants to stay healthy.",
        [
            { text: "eat" },
            { text: "to eat" },
            { text: "eating", correct: true },
            { text: "eaten" },
        ],
        "Avoid đi với V-ing: avoids eating.",
    ),
    question(
        2,
        "The flowers in the garden smell ___ after the morning rain.",
        [
            { text: "wonderfully" },
            { text: "wonderful", correct: true },
            { text: "wonder" },
            { text: "wondered" },
        ],
        "Smell là linking verb nên theo sau là tính từ wonderful.",
    ),
    question(
        3,
        "Please remember ___ off all the lights before you leave the office.",
        [
            { text: "turn" },
            { text: "turning" },
            { text: "to turn", correct: true },
            { text: "turned" },
        ],
        "Remember to-V mang nghĩa nhớ phải làm việc chưa xảy ra.",
    ),
    question(
        4,
        "Neither my parents nor my brother ___ at home right now.",
        [
            { text: "is", correct: true },
            { text: "are" },
            { text: "were" },
            { text: "be" },
        ],
        "Neither A nor B chia theo chủ ngữ gần động từ nhất: my brother số ít.",
    ),
    question(
        5,
        "The teacher made the students ___ the whole paragraph ten times.",
        [
            { text: "rewrite", correct: true },
            { text: "to rewrite" },
            { text: "rewriting" },
            { text: "rewrote" },
        ],
        "Make + object + bare infinitive: made the students rewrite.",
    ),
    question(
        6,
        "I am really looking forward to ___ you at the conference next week.",
        [
            { text: "meet" },
            { text: "meeting", correct: true },
            { text: "met" },
            { text: "be met" },
        ],
        "Look forward to là cụm cố định đi với V-ing.",
    ),
    question(
        7,
        "The number of students applying to this university ___ increased significantly this year.",
        [
            { text: "have" },
            { text: "has", correct: true },
            { text: "are" },
            { text: "were" },
        ],
        "The number of + danh từ số nhiều đi với động từ số ít: has increased.",
    ),
    question(
        8,
        "Your hair is too long. It needs ___ before the wedding ceremony.",
        [
            { text: "cut" },
            { text: "to cut" },
            { text: "cutting", correct: true },
            { text: "be cut" },
        ],
        "Need + V-ing có nghĩa bị động: tóc cần được cắt.",
    ),
    question(
        9,
        "Ten kilometers ___ a long distance to walk without taking a break.",
        [
            { text: "are" },
            { text: "were" },
            { text: "is", correct: true },
            { text: "have been" },
        ],
        "Khoảng cách được xem là một đơn vị nên dùng động từ số ít is.",
    ),
    question(
        10,
        "He denied ___ the confidential documents from the manager's desk.",
        [
            { text: "steal" },
            { text: "to steal" },
            { text: "stolen" },
            { text: "stealing", correct: true },
        ],
        "Deny đi với V-ing: denied stealing.",
    ),
    question(
        11,
        "We stopped ___ some coffee because we were feeling very sleepy on the highway.",
        [
            { text: "buy" },
            { text: "buying" },
            { text: "to buy", correct: true },
            { text: "bought" },
        ],
        "Stop to-V nghĩa là dừng việc đang làm để làm một việc khác.",
    ),
    question(
        12,
        "The captain, along with his crew members, ___ rescued by the coast guard yesterday.",
        [
            { text: "was", correct: true },
            { text: "were" },
            { text: "are" },
            { text: "have been" },
        ],
        "Along with không làm thay đổi chủ ngữ chính; captain số ít và câu ở quá khứ.",
    ),
    question(
        13,
        "I ___ that you should apologize to her for what happened yesterday.",
        [
            { text: "am thinking" },
            { text: "think", correct: true },
            { text: "was thinking" },
            { text: "have been thinking" },
        ],
        "Think mang nghĩa nêu ý kiến là stative verb, thường không dùng ở thì tiếp diễn.",
    ),
    question(
        14,
        "They managed ___ the project ahead of schedule despite many difficulties.",
        [
            { text: "finish" },
            { text: "finishing" },
            { text: "to finish", correct: true },
            { text: "finished" },
        ],
        "Manage đi với to-V: managed to finish.",
    ),
    question(
        15,
        "You had better ___ an umbrella with you; the sky looks very dark.",
        [
            { text: "take", correct: true },
            { text: "to take" },
            { text: "taking" },
            { text: "taken" },
        ],
        "Had better đi với động từ nguyên mẫu không to.",
    ),
    question(
        16,
        "Physics ___ my favorite subject when I was in high school.",
        [
            { text: "were" },
            { text: "are" },
            { text: "was", correct: true },
            { text: "have been" },
        ],
        "Tên môn học tận cùng bằng -s như Physics vẫn dùng động từ số ít.",
    ),
    question(
        17,
        "She suggested ___ a taxi to the airport instead of taking the bus.",
        [
            { text: "to take" },
            { text: "take" },
            { text: "took" },
            { text: "taking", correct: true },
        ],
        "Suggest đi với V-ing: suggested taking.",
    ),
    question(
        18,
        "A number of workers ___ protesting against the new company policy outside the gate.",
        [
            { text: "is" },
            { text: "are", correct: true },
            { text: "was" },
            { text: "has been" },
        ],
        "A number of + danh từ số nhiều đi với động từ số nhiều: are protesting.",
    ),
    question(
        19,
        "My parents never allow me ___ out past midnight on weekdays.",
        [
            { text: "stay" },
            { text: "staying" },
            { text: "to stay", correct: true },
            { text: "stayed" },
        ],
        "Allow + object + to-V: allow me to stay.",
    ),
    question(
        20,
        "I regret ___ you that your application for the position has not been successful.",
        [
            { text: "inform" },
            { text: "informing" },
            { text: "to inform", correct: true },
            { text: "informed" },
        ],
        "Regret to-V dùng khi tiếc phải thông báo một tin không vui.",
    ),
];

export const verbsTemplate: Template = {
    id: "default-verbs",
    title: "Động từ trong tiếng Anh (Verbs)",
    description:
        "Phân loại động từ, dạng thức động từ, stative verbs và hòa hợp chủ ngữ - động từ.",
    level: "intermediate",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Động từ trong tiếng Anh (Verbs)</h1>
<h2>Phần 1: Phân loại động từ cốt lõi</h2>
<h3>1. Ngoại động từ (Transitive Verbs) và nội động từ (Intransitive Verbs)</h3>
<ul><li><strong>Ngoại động từ (Vt):</strong> diễn tả hành động tác động trực tiếp lên một đối tượng và bắt buộc có tân ngữ <code>O</code>. Ví dụ: <em>She bought a new laptop. He loves music.</em></li><li><strong>Nội động từ (Vi):</strong> diễn tả hành động tự thân của chủ ngữ, không cần tân ngữ; có thể đi với trạng từ hoặc giới từ. Ví dụ: <em>The baby is sleeping peacefully. Birds fly in the sky.</em></li><li>Một số động từ dùng được theo cả hai cách tùy ngữ cảnh, như <em>run, open, eat, read</em>.</li></ul>
<h3>2. Động từ liên kết (Linking Verbs)</h3>
<p>Động từ liên kết nối chủ ngữ với danh từ hoặc tính từ mô tả trạng thái, tính chất của chủ ngữ, không diễn tả hành động trực tiếp. Các động từ thường gặp: <em>be, become, get, seem, appear, look, feel, sound, smell, taste, remain, stay</em>.</p>
<p><strong>Quy tắc:</strong> sau linking verb dùng tính từ hoặc danh từ, không dùng trạng từ. Ví dụ: <em>The soup tastes delicious.</em> và <em>She became a doctor.</em></p>
<h3>3. Động từ chỉ trạng thái (Stative Verbs)</h3>
<p>Stative verbs diễn tả suy nghĩ, cảm xúc, giác quan hoặc sự sở hữu: <em>know, believe, understand, want, need, like, love, hate, belong, own, consist</em>. Các động từ này thường không dùng ở thì tiếp diễn: <em>I understand what you mean</em>, không dùng <em>I am understanding</em>.</p>
<h2>Phần 2: Các dạng thức của động từ (Verb Forms)</h2>
<h3>1. Động từ đi với to-V (to-infinitive)</h3>
<p>Sau các động từ như <em>want, decide, hope, plan, agree, refuse, promise, offer, expect, manage, fail, afford, learn, pretend, seem, tend</em> dùng <code>to-V</code>: <em>They decided to move to Da Nang.</em></p>
<p>Cấu trúc <code>V + O + to-V</code> dùng sau <em>advise, allow, ask, encourage, expect, force, invite, order, persuade, remind, tell, want, warn</em>: <em>My parents encouraged me to study abroad.</em></p>
<p>Sau tính từ dùng cấu trúc <code>It is + Adj + (for O) + to-V</code>: <em>It is difficult to learn a new language.</em></p>
<h3>2. Động từ đi với V-ing (gerund)</h3>
<p>Sau các động từ <em>enjoy, avoid, mind, finish, suggest, practice, consider, admit, deny, delay, postpone, miss, risk, keep, imagine, can't stand, can't help</em> dùng <code>V-ing</code>: <em>Would you mind opening the window?</em></p>
<p>Sau tất cả giới từ như <em>in, on, at, of, for, about, without, before, after</em> dùng <code>V-ing</code>: <em>She is interested in painting. He left without saying goodbye.</em></p>
<p>Một số cụm có <code>to</code> nhưng vẫn dùng <code>V-ing</code>: <em>look forward to, be used to, get used to, object to, be accustomed to, admit to, confess to</em>. Ví dụ: <em>I look forward to hearing from you.</em></p>
<h3>3. Động từ đi với cả to-V và V-ing nhưng khác nghĩa</h3>
<table><thead><tr><th>Động từ</th><th>+ to-V</th><th>+ V-ing</th></tr></thead><tbody><tr><td>remember</td><td>nhớ phải làm việc chưa làm</td><td>nhớ đã làm việc trong quá khứ</td></tr><tr><td>forget</td><td>quên phải làm việc chưa làm</td><td>quên đã làm việc trong quá khứ</td></tr><tr><td>regret</td><td>tiếc phải thông báo hoặc làm việc hiện tại</td><td>hối tiếc vì đã làm việc trong quá khứ</td></tr><tr><td>stop</td><td>dừng để làm việc khác</td><td>dừng hẳn việc đang làm</td></tr><tr><td>try</td><td>cố gắng làm việc</td><td>thử làm việc để xem kết quả</td></tr><tr><td>need</td><td>cần làm việc, nghĩa chủ động</td><td>cần được làm việc, nghĩa bị động</td></tr></tbody></table>
<h3>4. Động từ nguyên mẫu không to (bare infinitive)</h3>
<p>Sau modal verbs <em>can, could, will, would, shall, should, may, might, must, had better, would rather</em> dùng động từ nguyên mẫu không <code>to</code>.</p>
<p>Trong cấu trúc sai khiến dùng <code>make / let + O + V-inf</code> và <code>have + O (người) + V-inf</code>: <em>He made me cry. I had the mechanic fix my car.</em></p>
<p>Sau <em>see, watch, hear, notice, feel + O</em>, dùng bare infinitive khi chứng kiến toàn bộ hành động, hoặc dùng <code>V-ing</code> khi chứng kiến một phần hành động đang diễn ra.</p>
<h2>Phần 3: Sự hòa hợp giữa chủ ngữ và động từ</h2>
<h3>1. Chủ ngữ số ít dùng động từ số ít</h3>
<ul><li>Danh từ không đếm được, danh từ số ít, hoặc <code>V-ing / to-V</code> làm chủ ngữ: <em>Swimming is good for health.</em></li><li>Đại từ bất định: <em>Everyone, someone, nobody, everything</em>.</li><li>Môn học, bệnh tật hoặc quốc gia tận cùng bằng <code>-s</code>: <em>Physics, Mathematics, news, measles, The United States</em>.</li><li>Khoảng cách, thời gian, tiền bạc và trọng lượng: <em>Ten dollars is enough. Five years is a long time.</em></li><li><code>Each / Every + N số ít</code> và <code>Either of / Neither of / One of + N số nhiều</code>.</li></ul>
<h3>2. Chủ ngữ số nhiều dùng động từ số nhiều</h3>
<ul><li><code>A and B</code> khi chỉ hai đối tượng khác nhau.</li><li><code>The + adjective</code> khi chỉ một nhóm người: <em>the rich, the poor, the elderly</em>.</li><li><code>A number of + N số nhiều</code> đi với động từ số nhiều, khác với <code>The number of + N số nhiều</code> đi với động từ số ít.</li></ul>
<h3>3. Các cấu trúc đặc biệt</h3>
<ul><li><code>Either A or B</code>, <code>Neither A nor B</code>, <code>Not only A but also B</code>: động từ hòa hợp với danh từ đứng gần động từ nhất, tức <code>B</code>.</li><li><code>A + as well as / together with / along with / accompanied by + B</code>: động từ hòa hợp với danh từ đứng đầu, tức <code>A</code>.</li></ul>`,
    questions,
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
