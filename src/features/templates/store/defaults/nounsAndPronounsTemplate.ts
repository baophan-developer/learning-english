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
        id: `nouns-pronouns-q${String(number).padStart(2, "0")}`,
        type: "multiple-choice",
        prompt,
        points: 1,
        hints: [
            {
                id: `nouns-pronouns-h${String(number).padStart(2, "0")}`,
                kind: "grammar",
                content:
                    "Đọc ngữ cảnh và xác định quy tắc về danh từ hoặc đại từ cần áp dụng.",
            },
        ],
        explanation,
        options: options.map((option, index) => ({
            id: `nouns-pronouns-q${String(number).padStart(2, "0")}-o${index + 1}`,
            text: option.text,
            correct: option.correct ?? false,
        })),
    };
}

const questions: MultipleChoiceQuestion[] = [
    question(
        1,
        "The police ___ investigating the robbery at the central bank right now.",
        [
            { text: "is" },
            { text: "are", correct: true },
            { text: "was" },
            { text: "has been" },
        ],
        "Police luôn đi với động từ số nhiều; right now cho biết hành động đang diễn ra.",
    ),
    question(
        2,
        "Could you give me some ___ on how to prepare for the job interview?",
        [
            { text: "advise" },
            { text: "advices" },
            { text: "advice", correct: true },
            { text: "advising" },
        ],
        "Advice là danh từ không đếm được, không thêm -s.",
    ),
    question(
        3,
        "Those books on the top shelf are not ___; they belong to Sarah.",
        [
            { text: "my" },
            { text: "me" },
            { text: "mine", correct: true },
            { text: "myself" },
        ],
        "Mine là đại từ sở hữu đứng độc lập, thay cho my books.",
    ),
    question(
        4,
        "Be careful with that sharp knife! You might cut ___.",
        [
            { text: "you" },
            { text: "your" },
            { text: "yours" },
            { text: "yourself", correct: true },
        ],
        "Chủ ngữ you tự chịu tác động nên dùng đại từ phản thân yourself.",
    ),
    question(
        5,
        "Look at the flock of ___ grazing peacefully in the green field.",
        [
            { text: "sheep", correct: true },
            { text: "sheeps" },
            { text: "a sheep" },
            { text: "sheepes" },
        ],
        "Sheep có dạng số ít và số nhiều giống nhau.",
    ),
    question(
        6,
        "___ in the class passed the final exam with flying colors.",
        [
            { text: "Everyone", correct: true },
            { text: "All" },
            { text: "Many" },
            { text: "Both" },
        ],
        "Everyone là đại từ bất định chỉ người và đi với động từ số ít.",
    ),
    question(
        7,
        "We stayed at ___ house during our summer holiday in Da Lat.",
        [
            { text: "Tom and Jerry" },
            { text: "Tom's and Jerry" },
            { text: "Tom and Jerry's", correct: true },
            { text: "Toms and Jerrys'" },
        ],
        "Sở hữu chung chỉ thêm 's vào danh từ cuối cùng: Tom and Jerry's house.",
    ),
    question(
        8,
        "I looked everywhere for my keys, but I couldn't find them ___.",
        [
            { text: "somewhere" },
            { text: "anywhere", correct: true },
            { text: "nowhere" },
            { text: "everywhere" },
        ],
        "Trong câu phủ định với couldn't, dùng anywhere.",
    ),
    question(
        9,
        "Two ___ and three ___ were waiting outside the principal's office.",
        [
            { text: "womans / childs" },
            { text: "women / children", correct: true },
            { text: "woman / children" },
            { text: "women / childs" },
        ],
        "Dạng số nhiều bất quy tắc là women và children.",
    ),
    question(
        10,
        "The man ___ car was stolen yesterday has reported it to the local authority.",
        [
            { text: "who" },
            { text: "whom" },
            { text: "which" },
            { text: "whose", correct: true },
        ],
        "Whose chỉ sự sở hữu và đứng trước danh từ car.",
    ),
    question(
        11,
        "My luggage ___ so heavy that I needed help carrying it to the taxi.",
        [
            { text: "were" },
            { text: "are" },
            { text: "was", correct: true },
            { text: "have been" },
        ],
        "Luggage là danh từ không đếm được nên đi với was trong ngữ cảnh quá khứ.",
    ),
    question(
        12,
        "Between you and ___, I don't think this business plan will succeed.",
        [{ text: "I" }, { text: "me", correct: true }, { text: "my" }, { text: "mine" }],
        "Sau giới từ between cần đại từ tân ngữ me.",
    ),
    question(
        13,
        "There is very little ___ left in the fridge, so we need to go grocery shopping.",
        [
            { text: "tomatoes" },
            { text: "apples" },
            { text: "milk", correct: true },
            { text: "eggs" },
        ],
        "Very little đi với danh từ không đếm được milk.",
    ),
    question(
        14,
        "The cat licked ___ paws clean after finishing its meal.",
        [
            { text: "it" },
            { text: "it's" },
            { text: "its", correct: true },
            { text: "itself" },
        ],
        "Its là tính từ sở hữu đứng trước danh từ paws; it's là it is/it has.",
    ),
    question(
        15,
        "___ are the shoes I bought at the shopping mall last weekend.",
        [
            { text: "This" },
            { text: "That" },
            { text: "These", correct: true },
            { text: "It" },
        ],
        "Shoes là số nhiều nên dùng đại từ chỉ định These.",
    ),
    question(
        16,
        "Nobody ___ what really happened to the ship in the Bermuda Triangle.",
        [
            { text: "know" },
            { text: "knows", correct: true },
            { text: "knowing" },
            { text: "have known" },
        ],
        "Nobody là đại từ bất định số ít nên động từ thêm -s: knows.",
    ),
    question(
        17,
        "She has two brothers, and ___ of them work as software engineers.",
        [
            { text: "both", correct: true },
            { text: "every" },
            { text: "each" },
            { text: "either" },
        ],
        "Both dùng cho hai người và đi với động từ số nhiều work.",
    ),
    question(
        18,
        "Would you like ___ sugar in your coffee?",
        [
            { text: "any" },
            { text: "some", correct: true },
            { text: "many" },
            { text: "a few" },
        ],
        "Some thường dùng trong lời mời hoặc đề nghị lịch sự.",
    ),
    question(
        19,
        "All the ___ in this old castle was imported from France in the 18th century.",
        [
            { text: "furnitures" },
            { text: "furniture", correct: true },
            { text: "a furniture" },
            { text: "pieces of furnitures" },
        ],
        "Furniture là danh từ không đếm được và không có dạng furnitures.",
    ),
    question(
        20,
        "Did you and your sister enjoy ___ at the music festival last night?",
        [
            { text: "yourself" },
            { text: "yourselves", correct: true },
            { text: "themselves" },
            { text: "ourselves" },
        ],
        "You and your sister là ngôi thứ hai số nhiều nên dùng yourselves.",
    ),
];

export const nounsAndPronounsTemplate: Template = {
    id: "default-nouns-and-pronouns",
    title: "Danh từ và đại từ (Nouns & Pronouns)",
    description:
        "Kiến thức chuyên sâu về danh từ, đại từ và 20 câu trắc nghiệm thực hành.",
    level: "basic",
    status: "published",
    knowledge: `<h1>Chuyên đề ngữ pháp: Danh từ (Nouns) và Đại từ (Pronouns)</h1>
<h2>Phần 1: Kiến thức chuyên sâu về danh từ</h2>
<h3>1. Phân loại danh từ</h3>
<h4>a. Danh từ đếm được và không đếm được</h4><ul><li><strong>Danh từ đếm được:</strong> có thể đếm bằng số, có dạng số ít và số nhiều: <em>a book → two books, one apple → five apples</em>.</li><li><strong>Danh từ không đếm được:</strong> không đếm trực tiếp bằng số, thường không có dạng số nhiều và đi với động từ số ít: <em>water, money, advice, information, news, furniture, luggage, knowledge, homework</em>.</li><li>Muốn đếm danh từ không đếm được, dùng đơn vị đo: <em>a glass of water, a piece of advice, two pieces of furniture</em>.</li></ul>
<h4>b. Danh từ cụ thể và trừu tượng</h4><ul><li><strong>Cụ thể:</strong> có thể cảm nhận bằng giác quan, như <em>table, dog, music, flower</em>.</li><li><strong>Trừu tượng:</strong> chỉ khái niệm, cảm xúc hoặc phẩm chất không có hình hài vật lý, như <em>happiness, freedom, love, courage, intelligence</em>.</li></ul>
<h4>c. Danh từ tập hợp</h4><p>Danh từ tập hợp chỉ một nhóm người/vật như một thể thống nhất: <em>family, team, police, staff, government, audience, class</em>. Dùng số ít khi xem nhóm là một đơn vị (<em>My family is very happy</em>), số nhiều khi nhấn mạnh từng thành viên (<em>My family are having dinner now</em>). <em>Police</em> và <em>cattle</em> luôn đi với động từ số nhiều.</p>
<h3>2. Quy tắc chuyển số ít sang số nhiều</h3><ol><li>Thông thường thêm <code>-s</code>: <em>cat → cats, house → houses</em>.</li><li>Tận cùng <code>-s, -ss, -sh, -ch, -x, -z</code> thêm <code>-es</code>: <em>bus → buses, watch → watches, box → boxes</em>.</li><li>Phụ âm + <code>y</code>: đổi <code>y</code> thành <code>i</code> rồi thêm <code>-es</code>: <em>baby → babies</em>; nguyên âm + <code>y</code> chỉ thêm <code>-s</code>: <em>boy → boys</em>.</li><li>Tận cùng <code>-f/-fe</code> thường đổi thành <code>-ves</code>: <em>leaf → leaves, knife → knives</em>; ngoại lệ <em>roofs, beliefs, chefs</em>.</li><li>Phụ âm + <code>o</code> thường thêm <code>-es</code>: <em>tomato → tomatoes, potato → potatoes, hero → heroes</em>; ngoại lệ <em>pianos, photos, radios</em>.</li><li>Bất quy tắc: <em>man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth, mouse → mice, goose → geese, ox → oxen</em>.</li><li>Không đổi dạng: <em>sheep, fish, deer, species, series, aircraft</em>.</li></ol>
<h3>3. Sở hữu cách (Possessive Case)</h3><ul><li>Danh từ số ít hoặc số nhiều không tận cùng bằng <code>-s</code> thêm <code>'s</code>: <em>Tom's car, the children's toys</em>.</li><li>Danh từ số nhiều tận cùng bằng <code>-s</code> chỉ thêm dấu lược: <em>the students' books, my parents' house</em>.</li><li>Sở hữu chung chỉ thêm <code>'s</code> vào danh từ cuối: <em>Tom and Mary's room</em>.</li><li>Sở hữu riêng thêm <code>'s</code> vào từng danh từ: <em>Tom's and Mary's rooms</em>.</li></ul>
<h2>Phần 2: Kiến thức chuyên sâu về đại từ</h2>
<h3>1. Năm nhóm đại từ cốt lõi</h3><table><thead><tr><th>Ngôi</th><th>Chủ ngữ</th><th>Tân ngữ</th><th>Tính từ sở hữu + danh từ</th><th>Đại từ sở hữu</th><th>Phản thân</th></tr></thead><tbody><tr><td>Tôi</td><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr><tr><td>Bạn/các bạn</td><td>you</td><td>you</td><td>your</td><td>yours</td><td>yourself/yourselves</td></tr><tr><td>Chúng tôi</td><td>we</td><td>us</td><td>our</td><td>ours</td><td>ourselves</td></tr><tr><td>Họ/chúng</td><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr><tr><td>Anh ấy</td><td>he</td><td>him</td><td>his</td><td>his</td><td>himself</td></tr><tr><td>Cô ấy</td><td>she</td><td>her</td><td>her</td><td>hers</td><td>herself</td></tr><tr><td>Nó</td><td>it</td><td>it</td><td>its</td><td>không dùng</td><td>itself</td></tr></tbody></table>
<p><strong>Phân biệt:</strong> tính từ sở hữu đi với danh từ (<em>my book</em>), đại từ sở hữu đứng độc lập (<em>This book is mine</em>). Đại từ phản thân dùng khi chủ ngữ và tân ngữ cùng đối tượng (<em>She looked at herself</em>) hoặc để nhấn mạnh (<em>I did it myself</em>).</p>
<h3>2. Các loại đại từ khác</h3><h4>a. Đại từ chỉ định</h4><p><em>This</em> là số ít/gần đối lập với <em>these</em> số nhiều/gần; <em>that</em> là số ít/xa đối lập với <em>those</em> số nhiều/xa.</p>
<h4>b. Đại từ bất định</h4><p>Chỉ người: <em>someone, somebody, anyone, anybody, everyone, everybody, no one, nobody</em>. Chỉ vật: <em>something, anything, everything, nothing</em>. Các đại từ này đi với động từ số ít. Dùng <em>some-</em> trong câu khẳng định và lời mời; <em>any-</em> trong câu hỏi/phủ định; <em>no-</em> tạo nghĩa phủ định nhưng động từ vẫn ở dạng khẳng định: <em>Nobody knows the truth</em>.</p>
<h4>c. Đại từ quan hệ</h4><ul><li><em>Who:</em> thay cho người, làm chủ ngữ hoặc tân ngữ.</li><li><em>Whom:</em> thay cho người, chỉ làm tân ngữ.</li><li><em>Which:</em> thay cho vật/sự việc.</li><li><em>That:</em> thay cho người và vật trong mệnh đề quan hệ xác định.</li><li><em>Whose:</em> chỉ sở hữu, theo sau là danh từ: <em>whose car</em>.</li></ul>`,
    questions,
    createdAt: "2026-12-06T00:00:00.000Z",
    updatedAt: "2026-12-06T00:00:00.000Z",
};
