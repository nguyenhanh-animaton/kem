// Mỗi dòng: việt | anh | IPA | trung | pinyin | Hán Việt | nhật | kana | romaji | Hán Việt của kanji
window.TOPICS = [
["Chào hỏi", `xin chào|hello|həˈləʊ|你好|nǐ hǎo|nhĩ hảo|こんにちは|こんにちは|konnichiwa|
cảm ơn|thank you|ˈθæŋk juː|谢谢|xièxie|tạ tạ|ありがとう|ありがとう|arigatō|
xin lỗi|sorry|ˈsɒri|对不起|duìbuqǐ|đối bất khởi|ごめんなさい|ごめんなさい|gomen nasai|
tạm biệt|goodbye|ˌɡʊdˈbaɪ|再见|zàijiàn|tái kiến|さようなら|さようなら|sayōnara|
vâng, đúng|yes|jes|是|shì|thị|はい|はい|hai|
không|no|nəʊ|不|bù|bất|いいえ|いいえ|iie|
làm ơn, xin mời|please|pliːz|请|qǐng|thỉnh|お願いします|おねがいします|onegai shimasu|nguyện
chào buổi sáng|good morning|ˌɡʊd ˈmɔːnɪŋ|早上好|zǎoshang hǎo|tảo thượng hảo|おはよう|おはよう|ohayō|
chúc ngủ ngon|good night|ˌɡʊd ˈnaɪt|晚安|wǎn'ān|vãn an|おやすみ|おやすみ|oyasumi|
tên|name|neɪm|名字|míngzi|danh tự|名前|なまえ|namae|danh tiền
tôi|I|aɪ|我|wǒ|ngã|私|わたし|watashi|tư
bạn (người bạn)|friend|frend|朋友|péngyou|bằng hữu|友達|ともだち|tomodachi|hữu đạt`],
["Số đếm", `một|one|wʌn|一|yī|nhất|一|いち|ichi|nhất
hai|two|tuː|二|èr|nhị|二|に|ni|nhị
ba|three|θriː|三|sān|tam|三|さん|san|tam
bốn|four|fɔː|四|sì|tứ|四|よん|yon|tứ
năm|five|faɪv|五|wǔ|ngũ|五|ご|go|ngũ
sáu|six|sɪks|六|liù|lục|六|ろく|roku|lục
bảy|seven|ˈsevn|七|qī|thất|七|なな|nana|thất
tám|eight|eɪt|八|bā|bát|八|はち|hachi|bát
chín|nine|naɪn|九|jiǔ|cửu|九|きゅう|kyū|cửu
mười|ten|ten|十|shí|thập|十|じゅう|jū|thập
một trăm|one hundred|wʌn ˈhʌndrəd|一百|yìbǎi|nhất bách|百|ひゃく|hyaku|bách
một nghìn|one thousand|wʌn ˈθaʊznd|一千|yìqiān|nhất thiên|千|せん|sen|thiên`],
["Gia đình", `bố|father|ˈfɑːðə|爸爸|bàba|bả bả|お父さん|おとうさん|otōsan|phụ
mẹ|mother|ˈmʌðə|妈妈|māma|ma ma|お母さん|おかあさん|okāsan|mẫu
anh trai|older brother|ˌəʊldə ˈbrʌðə|哥哥|gēge|ca ca|お兄さん|おにいさん|onīsan|huynh
chị gái|older sister|ˌəʊldə ˈsɪstə|姐姐|jiějie|tỷ tỷ|お姉さん|おねえさん|onēsan|tỷ
em trai|younger brother|ˌjʌŋɡə ˈbrʌðə|弟弟|dìdi|đệ đệ|弟|おとうと|otōto|đệ
em gái|younger sister|ˌjʌŋɡə ˈsɪstə|妹妹|mèimei|muội muội|妹|いもうと|imōto|muội
gia đình|family|ˈfæməli|家人|jiārén|gia nhân|家族|かぞく|kazoku|gia tộc
trẻ em|child|tʃaɪld|孩子|háizi|hài tử|子供|こども|kodomo|tử cung
đàn ông|man|mæn|男人|nánrén|nam nhân|男の人|おとこのひと|otoko no hito|nam, nhân
phụ nữ|woman|ˈwʊmən|女人|nǚrén|nữ nhân|女の人|おんなのひと|onna no hito|nữ, nhân
giáo viên|teacher|ˈtiːtʃə|老师|lǎoshī|lão sư|先生|せんせい|sensei|tiên sinh
học sinh|student|ˈstjuːdnt|学生|xuésheng|học sinh|学生|がくせい|gakusei|học sinh`],
["Ăn uống", `nước|water|ˈwɔːtə|水|shuǐ|thủy|水|みず|mizu|thủy
trà|tea|tiː|茶|chá|trà|お茶|おちゃ|ocha|trà
cà phê|coffee|ˈkɒfi|咖啡|kāfēi|ca phê|コーヒー|コーヒー|kōhī|
cơm|rice|raɪs|米饭|mǐfàn|mễ phạn|ご飯|ごはん|gohan|phạn
bánh mì|bread|bred|面包|miànbāo|miến bao|パン|パン|pan|
thịt|meat|miːt|肉|ròu|nhục|肉|にく|niku|nhục
cá|fish|fɪʃ|鱼|yú|ngư|魚|さかな|sakana|ngư
rau|vegetable|ˈvedʒtəbl|蔬菜|shūcài|sơ thái|野菜|やさい|yasai|dã thái
trái cây|fruit|fruːt|水果|shuǐguǒ|thủy quả|果物|くだもの|kudamono|quả vật
trứng|egg|eɡ|鸡蛋|jīdàn|kê đản|卵|たまご|tamago|noãn
ăn|eat|iːt|吃|chī|ngật|食べる|たべる|taberu|thực
uống|drink|drɪŋk|喝|hē|hát|飲む|のむ|nomu|ẩm`],
["Thời gian", `hôm nay|today|təˈdeɪ|今天|jīntiān|kim thiên|今日|きょう|kyō|kim nhật
ngày mai|tomorrow|təˈmɒrəʊ|明天|míngtiān|minh thiên|明日|あした|ashita|minh nhật
hôm qua|yesterday|ˈjestədeɪ|昨天|zuótiān|tạc thiên|昨日|きのう|kinō|tạc nhật
bây giờ|now|naʊ|现在|xiànzài|hiện tại|今|いま|ima|kim
buổi sáng|morning|ˈmɔːnɪŋ|早上|zǎoshang|tảo thượng|朝|あさ|asa|triêu
buổi tối|evening|ˈiːvnɪŋ|晚上|wǎnshang|vãn thượng|夜|よる|yoru|dạ
năm (thời gian)|year|jɪə|年|nián|niên|年|とし|toshi|niên
tháng|month|mʌnθ|月|yuè|nguyệt|月|つき|tsuki|nguyệt
tuần|week|wiːk|星期|xīngqī|tinh kỳ|週|しゅう|shū|chu
ngày|day|deɪ|天|tiān|thiên|日|ひ|hi|nhật
thời gian|time|taɪm|时间|shíjiān|thời gian|時間|じかん|jikan|thời gian
cuối tuần|weekend|ˌwiːkˈend|周末|zhōumò|chu mạt|週末|しゅうまつ|shūmatsu|chu mạt`],
["Đi lại", `xe hơi|car|kɑː|汽车|qìchē|khí xa|車|くるま|kuruma|xa
tàu hỏa|train|treɪn|火车|huǒchē|hỏa xa|電車|でんしゃ|densha|điện xa
máy bay|airplane|ˈeəpleɪn|飞机|fēijī|phi cơ|飛行機|ひこうき|hikōki|phi hành cơ
nhà ga|station|ˈsteɪʃn|车站|chēzhàn|xa trạm|駅|えき|eki|dịch
sân bay|airport|ˈeəpɔːt|机场|jīchǎng|cơ trường|空港|くうこう|kūkō|không cảng
đường|road|rəʊd|路|lù|lộ|道|みち|michi|đạo
bên trái|left|left|左边|zuǒbian|tả biên|左|ひだり|hidari|tả
bên phải|right|raɪt|右边|yòubian|hữu biên|右|みぎ|migi|hữu
khách sạn|hotel|həʊˈtel|酒店|jiǔdiàn|tửu điếm|ホテル|ホテル|hoteru|
nhà hàng|restaurant|ˈrestrɒnt|饭店|fàndiàn|phạn điếm|レストラン|レストラン|resutoran|
đi|go|ɡəʊ|去|qù|khứ|行く|いく|iku|hành
đến|come|kʌm|来|lái|lai|来る|くる|kuru|lai`],
["Thiên nhiên", `mặt trời|sun|sʌn|太阳|tàiyáng|thái dương|太陽|たいよう|taiyō|thái dương
núi|mountain|ˈmaʊntən|山|shān|sơn|山|やま|yama|sơn
sông|river|ˈrɪvə|河|hé|hà|川|かわ|kawa|xuyên
biển|sea|siː|海|hǎi|hải|海|うみ|umi|hải
cây|tree|triː|树|shù|thụ|木|き|ki|mộc
hoa|flower|ˈflaʊə|花|huā|hoa|花|はな|hana|hoa
mưa|rain|reɪn|雨|yǔ|vũ|雨|あめ|ame|vũ
tuyết|snow|snəʊ|雪|xuě|tuyết|雪|ゆき|yuki|tuyết
gió|wind|wɪnd|风|fēng|phong|風|かぜ|kaze|phong
bầu trời|sky|skaɪ|天空|tiānkōng|thiên không|空|そら|sora|không
con chó|dog|dɒɡ|狗|gǒu|cẩu|犬|いぬ|inu|khuyển
con mèo|cat|kæt|猫|māo|miêu|猫|ねこ|neko|miêu`],
["Tính từ", `to, lớn|big|bɪɡ|大|dà|đại|大きい|おおきい|ōkii|đại
nhỏ|small|smɔːl|小|xiǎo|tiểu|小さい|ちいさい|chiisai|tiểu
tốt|good|ɡʊd|好|hǎo|hảo|良い|よい|yoi|lương
xấu, tệ|bad|bæd|坏|huài|hoại|悪い|わるい|warui|ác
mới|new|njuː|新|xīn|tân|新しい|あたらしい|atarashii|tân
cũ|old|əʊld|旧|jiù|cựu|古い|ふるい|furui|cổ
nóng (thời tiết)|hot|hɒt|热|rè|nhiệt|暑い|あつい|atsui|thử
lạnh (thời tiết)|cold|kəʊld|冷|lěng|lãnh|寒い|さむい|samui|hàn
đắt|expensive|ɪkˈspensɪv|贵|guì|quý|高い|たかい|takai|cao
rẻ|cheap|tʃiːp|便宜|piányi|tiện nghi|安い|やすい|yasui|an
ngon|delicious|dɪˈlɪʃəs|好吃|hǎochī|hảo ngật|美味しい|おいしい|oishii|mỹ vị
đẹp|beautiful|ˈbjuːtɪfl|漂亮|piàoliang|phiêu lượng|美しい|うつくしい|utsukushii|mỹ`]
].map(([name, rows]) => ({ name, rows: rows.split("\n").map(r => r.split("|")) }));
