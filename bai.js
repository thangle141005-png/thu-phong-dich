const GIAI_DOAN = [
 {ten:'Nền tảng',mo:'Âm Dương sinh ra tám hình ảnh như thế nào',bai:[1,7]},
 {ten:'Giải phẫu một quẻ',mo:'Đọc sáu vạch như đọc một câu chuyện',bai:[8,12]},
 {ten:'Lời trong sách',mo:'Quái từ, Đại Tượng, hào từ nói gì',bai:[13,15]},
 {ten:'Các quẻ cốt lõi',mo:'Mười hai quẻ gần với đời sống nhất',bai:[16,22]},
 {ten:'Thực hành',mo:'Tự lập quẻ, tự đọc quẻ, tự soi mình',bai:[23,25]}
];
/* o: các lựa chọn, d: đáp án đúng, g: giải thích */
const BAI = [
{n:1,ten:'Thái Cực, cái Một ban đầu',han:'太極',nghia:'Thái là rất lớn, Cực là tột cùng.',hinh:'giay',
 y:'Thái Cực là trạng thái trọn vẹn, chưa phân chia. Hai mặt đối lập cùng sinh ra từ một gốc, nên chúng không phải kẻ thù của nhau.',
 ct:'Cơn mưa buổi sáng',c:'Người bán áo mưa thấy may. Người đang đi dã ngoại thấy xui. Cơn mưa vẫn chỉ là một. "May" và "xui" là hai cái nhãn dán lên sau.',
 nho:'Tờ giấy chưa gấp thì chưa có bên trái, bên phải.',
 q:'Trời mưa đúng hôm bạn định phơi chăn. Cách nhìn nào gần với Thái Cực?',o:['Mưa là chuyện xui, hôm nay hỏng rồi','Mưa là mưa; việc phơi chăn thì dời, cây ngoài sân được tưới'],d:1,
 g:'Bạn nhìn trọn sự việc trước, rồi mới xét nó tiện hay bất tiện cho mình.',viec:'Khi gặp một chuyện khó chịu, đợi ba hơi thở rồi mới gọi nó là tốt hay xấu.'},
{n:2,ten:'Lưỡng Nghi, Âm và Dương',han:'兩儀',nghia:'Lưỡng là hai, Nghi là dạng. Dương là phía có nắng, Âm là phía bóng râm.',hinh:'taiji',
 y:'Dương sáng, động, cho ra. Âm tối, tĩnh, nhận vào. Âm không xấu, Dương không tốt; hai bên cần nhau như hít vào và thở ra. Âm Dương cũng luôn là so sánh: đi bộ là Dương so với ngồi, là Âm so với chạy.',
 ct:'Hai nửa của một ngày',c:'Một người thợ làm từ sáng tới tối, khoe rằng mình không cần nghỉ. Tuần đầu làm rất nhanh, tuần thứ ba bắt đầu làm hỏng. Ban đêm không phải phần thừa của ban ngày.',
 nho:'Hít vào và thở ra. Thiếu một bên thì không thở được.',
 q:'So với chạy bộ, đi bộ là gì?',o:['Âm','Dương'],d:0,g:'Đi bộ tĩnh hơn chạy nên là Âm. So với ngồi yên, nó lại là Dương.',viec:'Chọn một khoảng 10 phút để "hít vào": không làm gì, không cầm điện thoại.'},
{n:3,ten:'Cùng tắc biến',han:'窮則變',nghia:'Cùng là tận cùng, tắc là "thì", biến là thay đổi.',hinh:'song',
 y:'Đi tới tận cùng thì đổi chiều. Khi một bên đầy nhất, bên kia đã bắt đầu nảy mầm. Mầm lúc đầu rất nhỏ nên dễ bị bỏ qua.',
 ct:'Đêm dài nhất năm',c:'Đông chí là đêm dài nhất. Nhìn ra cửa chỉ thấy tối và lạnh. Nhưng từ hôm sau, ngày bắt đầu dài thêm một chút, dù chưa ai nhận ra.',
 nho:'Sau đông chí, ngày dài ra.',
 q:'Bạn vừa trải qua một tháng rất tệ. Theo ý bài này, nên làm gì?',o:['Đổi hết mọi thứ ngay trong ngày mai','Tìm một điều nhỏ đang khá lên và chăm nó'],d:1,
 g:'Mầm mới rất nhỏ. Nó cần được chăm bằng một việc nhỏ, không cần đổi đời ngay.',viec:'Viết ra một điều nhỏ đang tốt lên trong tuần này.'},
{n:4,ten:'Tứ Tượng, bốn nhịp của biến đổi',han:'四象',nghia:'Tứ là bốn, Tượng là hình ảnh. Thiếu là non trẻ, Thái là cực thịnh.',hinh:'tutuong',
 y:'Chồng hai vạch Âm Dương lên nhau, đọc từ dưới lên, ta có bốn nhịp. Giữa hai đầu luôn có giai đoạn chuyển tiếp, và mỗi giai đoạn cần một cách sống khác nhau.',
 ct:'Người trồng rau',c:'Mùa xuân ông gieo hạt, mùa hạ ông tưới, mùa thu ông gặt, mùa đông ông để đất nghỉ. Người hàng xóm gieo hạt giữa mùa đông rồi trách hạt giống dở.',
 nho:'Bình minh, giữa trưa, hoàng hôn, nửa đêm.',
 q:'Bạn mới bắt đầu học đàn được hai tuần, đang rất hứng. Đó là nhịp nào?',o:['Thiếu Dương, nảy mầm','Thái Dương, rực rỡ','Thái Âm, nghỉ sâu'],d:0,
 g:'Mới nhen lên, còn non. Lúc này cần tập đều, chưa cần biểu diễn. Có sách vẽ Thiếu Dương và Thiếu Âm ngược lại; trang này theo cách đọc vạch dưới là nền.',viec:'Chọn một việc bạn đang làm và gọi tên mùa của nó.'},
{n:5,ten:'Bát Quái, tám hình ảnh tự nhiên',han:'八卦',nghia:'Bát là tám, Quái là quẻ.',hinh:'batquai',
 y:'Ba vạch chồng lên nhau cho 2 × 2 × 2 = 8 quẻ. Mỗi quẻ là một kiểu năng lượng, không phải điềm lành hay dữ. Cùng một vạch, đặt ở vị trí khác thì ra năng lượng khác.',
 ct:'Tám người trong một nhóm',c:'Có người luôn khởi xướng (Càn), người âm thầm đỡ việc (Khôn), người bật ý đầu tiên (Chấn), người thuyết phục nhẹ nhàng (Tốn), người biết hiểm ở đâu (Khảm), người nhìn ra vấn đề (Ly), người biết nói dừng (Cấn), người làm cả nhóm cười (Đoài). Nhóm cần đủ tám.',
 nho:'Chấn có dương ở dưới nên bật lên. Cấn có dương trên đỉnh nên đứng yên.',
 q:'Quẻ nào là "núi", mang ý dừng lại?',o:['Chấn','Cấn','Đoài'],d:1,g:'Cấn có vạch liền nằm trên cùng, lên tới đỉnh thì dừng.',viec:'Hôm nay bạn giống quẻ nào nhất? Vì sao?'},
{n:6,ten:'Tiên Thiên và Hậu Thiên',han:'先天 · 後天',nghia:'Tiên Thiên là trước trời, Hậu Thiên là sau trời.',hinh:'vong',
 y:'Tiên Thiên giống tấm bản đồ: các cặp đối nhau nằm đối diện, cả ba vạch đều ngược nhau. Hậu Thiên giống chiếc đồng hồ: năng lượng đi một vòng trong ngày, từ Chấn lúc bình minh tới Cấn trước rạng đông.',
 ct:'Bản đồ và đồng hồ',c:'Đi lạc thì cần bản đồ: nhìn sang phía đối diện để biết mình đang thiếu gì. Mệt mỏi thì cần đồng hồ: xem đang là giờ nào để làm đúng việc của giờ ấy.',
 nho:'Lệch thì nhìn sang đối diện. Mệt thì xem đang ở giờ nào.',
 q:'Trong vòng Hậu Thiên, quẻ nào ứng với giữa trưa?',o:['Càn','Ly','Khảm'],d:1,g:'Ly là lửa, là lúc sáng nhất. Càn ứng với buổi tối, Khảm ứng với nửa đêm.',viec:'Ghi lại giờ bạn tỉnh táo nhất và giờ bạn nên nghỉ.'},
{n:7,ten:'Ngũ Hành, sinh và khắc',han:'五行',nghia:'Ngũ là năm, Hành là vận động.',hinh:'nguhanh',
 y:'Năm kiểu vận động: Mộc vươn lên, Hỏa tỏa sáng, Thổ chứa và nuôi, Kim thu gọn, Thủy lắng xuống. Sinh là chân ga, Khắc là chân phanh. Muốn hãm X thì hỏi "ai khắc X?", đừng hỏi "X khắc ai?".',
 ct:'Người có quá nhiều ý tưởng',c:'Mỗi sáng anh nghĩ ra năm dự án, cuối tháng chưa xong dự án nào. Mộc đang quá mạnh. Anh cần cây kéo tỉa cành (Kim): giữ một, cắt bốn.',
 nho:'Trên vòng tròn, đứng cạnh nhau là sinh, cách một bước là khắc. Ngũ Hành vốn là học thuyết riêng, tới đời Hán mới ghép chặt với Kinh Dịch.',
 q:'Bạn đang nóng giận (Hỏa quá mạnh). Hành nào hãm được?',o:['Mộc','Kim','Thủy'],d:2,g:'Thủy khắc Hỏa. Ngủ một đêm rồi hãy quyết. Mộc thì chỉ làm lửa cháy thêm.',viec:'Tìm một thứ đang quá đà trong tuần này và chọn chân phanh cho nó.'},
{n:8,ten:'Quẻ đơn và quẻ kép',han:'單卦 · 重卦',nghia:'Quẻ đơn có 3 vạch, quẻ kép có 6 vạch.',hinh:'que:39,15,36,35',
 y:'Hai quẻ đơn chồng lên nhau thành một quẻ kép: 8 × 8 = 64 quẻ. Quẻ dưới (nội quái) là bên trong, là mình. Quẻ trên (ngoại quái) là bên ngoài, là hoàn cảnh. Đọc ba bước: dưới là gì, trên là gì, ghép lại thành cảnh gì.',
 ct:'Đoạn đường ngập',c:'Bạn chạy xe tới đoạn đường ngập nước. Phía trước là nước (Khảm ở trên), trong lòng bạn biết dừng (Cấn ở dưới). Ghép lại thành quẻ Kiển: gian nan, nên dừng lại tìm đường khác.',
 nho:'Dưới là mình, trên là hoàn cảnh.',
 q:'Núi nằm dưới đất: dưới là Cấn, trên là Khôn. Cảnh này gợi điều gì?',o:['Giỏi mà bình dị','Hung hăng tiến tới'],d:0,g:'Đó là quẻ Khiêm. Cao như núi mà chịu nằm dưới đất.',viec:'Tả việc đang làm bằng hai hình ảnh: trong lòng mình là gì, bên ngoài là gì.'},
{n:9,ten:'Sáu hào, sáu chặng của một câu chuyện',han:'六爻',nghia:'Hào là một vạch trong quẻ, đếm từ dưới lên.',hinh:'rong',
 y:'Sáu hào là sáu chặng của cùng một việc: Sơ, Nhị, Tam, Tứ, Ngũ, Thượng. Trong quẻ Càn, cùng là một con rồng mà mỗi chặng có một cách hành xử. Đúng việc mà sai lúc vẫn hỏng.',
 ct:'Đầu bếp tám năm',c:'Minh nấu bếp đã tám năm, đang tính mở quán. Anh không còn là rồng ẩn, cũng chưa phải rồng bay. Anh ở hào Tứ: đứng bên vực, thử nhảy, và được quyền lùi lại.',
 nho:'Hỏi "tôi đã đi qua những gì rồi?", đừng hỏi "tôi muốn tới đâu?".',
 q:'Lan mới học guitar hai tuần mà muốn bán vé biểu diễn. Lan đang ở hào nào?',o:['Sơ, rồng còn ẩn','Ngũ, rồng bay trên trời'],d:0,g:'Còn đang tập. Điều đúng lúc này là tập tiếp, chưa phải bán vé.',viec:'Chọn một mục tiêu và đặt mình vào đúng một trong sáu chặng.'},
{n:10,ten:'Đắc vị và Đắc trung',han:'得位 · 得中',nghia:'Đắc vị là được đúng chỗ. Đắc trung là được mức giữa.',hinh:'vi:63,64,15',
 y:'Hào 1, 3, 5 là chỗ của Dương. Hào 2, 4, 6 là chỗ của Âm. Đúng thì gọi là đắc vị, sai thì gọi là thất vị. Hào 2 và hào 5 nằm giữa quẻ đơn của mình nên gọi là đắc trung, dù Âm hay Dương.',
 ct:'Làm trái nghề',c:'Mai học kế toán mà làm bán hàng (thất vị). Nhưng Mai làm đều, biết hỏi, không quá đà (đắc trung). Sau một năm Mai vẫn đứng vững.',
 nho:'Kinh Dịch thường coi trọng Trung hơn Vị.',
 q:'Quẻ nào có cả sáu hào đều đúng chỗ?',o:['Vị Tế','Ký Tế'],d:1,g:'Ký Tế nghĩa là đã xong. Vị Tế thì ngược lại, cả sáu hào đều lệch chỗ.',viec:'Hôm nay có việc gì bạn làm "vừa độ", như pha một ấm trà không đậm không nhạt?'},
{n:11,ten:'Tương ứng, đỡ và cưỡi',han:'應 · 承 · 乘',nghia:'Ứng 應 là đáp lại. Thừa 承 là đỡ, thừa 乘 là cưỡi; hai chữ đọc giống nhau nhưng nghĩa khác.',hinh:'ung',
 y:'Các hào có quan hệ với nhau. Hào 1 ứng với 4, 2 với 5, 3 với 6; một Âm một Dương thì gọi là có ứng. Với hai hào sát nhau: Âm ở dưới đỡ Dương ở trên thì thuận, Âm ở trên cưỡi Dương ở dưới thì khó.',
 ct:'Cuộc gọi có người nghe',c:'Bạn làm ở tầng dưới, gặp chuyện khó. Có người ở tầng trên nghe máy và cần đúng thứ bạn có: đó là ứng. Không ai nghe máy thì bạn vẫn làm được, chỉ vất vả hơn.',
 nho:'Ứng là cách ba bậc. Đỡ và cưỡi là sát nhau.',
 q:'Hào 2 là Dương. Hào 5 là gì thì có ứng?',o:['Âm','Dương'],d:0,g:'Một Âm một Dương mới đáp lại nhau, như ổ cắm và phích cắm.',viec:'Ai là "hào ứng" của bạn trong việc đang làm? Nhắn cho họ một câu.'},
{n:12,ten:'Hào động, quẻ hỗ, quẻ biến',han:'動爻 · 互卦 · 變卦',nghia:'Động là chuyển, Hỗ là lồng nhau, Biến là đổi.',hinh:'bien',
 y:'Quẻ chủ là tình thế bây giờ. Hào động là chỗ đang chuyển: Dương thành Âm, Âm thành Dương. Đổi hào ấy ta được quẻ biến, là hướng đi tới. Quẻ hỗ lấy hào 2, 3, 4 làm quẻ dưới và 3, 4, 5 làm quẻ trên, cho thấy điều ẩn bên trong.',
 ct:'Bức tranh ba lớp',c:'Quẻ chủ là tấm ảnh chụp hôm nay. Quẻ hỗ là phim chụp bên trong. Quẻ biến là tấm ảnh nếu xu hướng này cứ tiếp tục. Xu hướng thì đổi được, vì bạn vẫn đang hành động.',
 nho:'Chủ là nay, hỗ là trong, biến là hướng tới.',
 q:'Quẻ Thái có hào 3 động, từ Dương thành Âm. Ta được quẻ nào?',o:['Lâm','Phục','Bĩ'],d:0,g:'Phần dưới từ Càn thành Đoài, phần trên vẫn là Khôn: đất trên, đầm dưới là quẻ Lâm.',viec:'Chọn một chuyện hiện tại: nếu chỉ đổi một điều, bạn đổi điều nào?'},
{n:13,ten:'Quái từ và Thoán truyện',han:'卦辭 · 彖傳',nghia:'Quái từ là lời của cả quẻ. Thoán truyện là lời giải thích quái từ.',hinh:'lop',
 y:'Mỗi quẻ có một câu rất ngắn nói về toàn cảnh. Truyền thống cho rằng Văn Vương viết quái từ và Khổng Tử viết phần giải thích. Nhiều nhà nghiên cứu ngày nay cho rằng sách hình thành dần qua nhiều đời. Bốn chữ hay gặp: nguyên (khởi đầu), hanh (thông), lợi (thuận), trinh (giữ vững).',
 ct:'Lời của quẻ Khiêm',c:'Quái từ quẻ Khiêm: "Khiêm hanh, quân tử hữu chung". Nghĩa là khiêm nhường thì thông, người quân tử đi được tới cùng. Không hứa sẽ thắng, chỉ nói cách đi cho trọn.',
 nho:'Quái từ là tựa đề, Thoán truyện là lời giảng tựa đề.',
 q:'Gặp chữ "trinh" trong quái từ, nên hiểu là gì?',o:['Giữ vững điều đúng','Chắc chắn gặp may'],d:0,g:'Trinh là bền và ngay. Nó nói về cách giữ mình, không phải lời hứa kết quả.',viec:'Viết một câu "quái từ" dài không quá tám chữ cho tuần này của bạn.'},
{n:14,ten:'Đại Tượng, lời khuyên cho người quân tử',han:'大象',nghia:'Đại là lớn, Tượng là hình ảnh. Hình ảnh lớn của cả quẻ.',hinh:'que:1,2,15,24',
 y:'Đại Tượng luôn có hai nửa: tả cảnh, rồi nói người quân tử học gì từ cảnh ấy. Đây là phần gần với triết lý sống nhất, và là phần nên đọc trước tiên khi mới học.',
 ct:'Trời và đất',c:'Quẻ Càn: trời vận hành mạnh mẽ, người quân tử tự cường không nghỉ. Quẻ Khôn: thế đất thuận và dày, người quân tử lấy đức dày mà chở muôn vật. Một bên là tự mạnh lên, một bên là biết nâng đỡ.',
 nho:'Nhìn cảnh, rồi hỏi: vậy tôi nên sống thế nào?',
 q:'Quẻ Tổn là đầm dưới chân núi. Đại Tượng khuyên bớt điều gì?',o:['Bớt giận và bớt tham','Bớt bạn bè'],d:0,g:'"Nén giận, chặn lòng tham". Bớt đúng chỗ là một sự được.',viec:'Nhìn một cảnh ngoài cửa sổ và tự viết một câu Đại Tượng.'},
{n:15,ten:'Hào từ và Tiểu Tượng',han:'爻辭 · 小象',nghia:'Hào từ là lời của từng hào. Tiểu Tượng là câu giải thích ngắn cho hào từ.',hinh:'rong',
 y:'Tên hào có hai phần: vị trí và loại hào. Số 9 (Cửu) chỉ hào Dương, số 6 (Lục) chỉ hào Âm. "Sơ Cửu" là hào đầu, Dương. "Lục Nhị" là hào thứ hai, Âm. Các chữ cát, hung, hối, lận, vô cữu nói về hướng của hành động, từ tốt tới cần sửa.',
 ct:'Rồng còn ẩn',c:'Sơ Cửu quẻ Càn: "Tiềm long vật dụng", rồng ẩn, chưa dùng. Tiểu Tượng giải thích: vì Dương còn ở dưới. Người có tài mà chưa đến lúc thì việc đúng là rèn thêm.',
 nho:'Chín là Dương, sáu là Âm. Vô cữu nghĩa là không có lỗi, một lời khen thầm.',
 q:'"Lục Ngũ" là hào nào?',o:['Hào thứ 5, Âm','Hào thứ 6, Dương'],d:0,g:'Lục cho biết Âm, Ngũ cho biết vị trí thứ năm.',viec:'Mở một quẻ bất kỳ, đọc hào đầu và hào cuối, xem câu chuyện đi về đâu.'},
{n:16,ten:'Càn và Khôn, cương và nhu',han:'乾 · 坤',nghia:'Càn là trời, Khôn là đất.',hinh:'que:1,2',
 y:'Càn là toàn Dương: khởi xướng, bền bỉ. Khôn là toàn Âm: tiếp nhận, hoàn thành. Hai quẻ này là cha mẹ của 62 quẻ còn lại. Người biết sống cần cả hai, dùng đúng lúc.',
 ct:'Hai người mở quán',c:'Người anh nghĩ món, đi tìm khách. Người chị giữ sổ, giữ bếp, giữ người. Khách khen người anh. Năm người anh ốm, quán vẫn chạy, và cả nhà mới thấy người chị mạnh thế nào.',
 nho:'Càn: tự cường không nghỉ. Khôn: đức dày chở muôn vật.',
 q:'Bạn mới vào một nhóm đã chạy tốt nhiều năm. Nên bắt đầu bằng?',o:['Khôn: nghe, hiểu, đỡ việc trước','Càn: thay đổi hết ngay'],d:0,g:'Đất nhận trước rồi mới nuôi được. Khi đã hiểu, Càn sẽ có chỗ dùng.',viec:'Hôm nay làm một việc theo kiểu Khôn: giúp mà không cần ai biết.'},
{n:17,ten:'Truân và Mông, khởi đầu gian nan',han:'屯 · 蒙',nghia:'Truân là khó khăn lúc mới sinh. Mông là non trẻ, chưa sáng.',hinh:'que:3,4',
 y:'Ngay sau Càn và Khôn là hai quẻ về sự khởi đầu. Truân nói rằng mới bắt đầu thì rối là bình thường. Mông nói rằng chưa biết không đáng xấu hổ, chỉ cần chịu hỏi. Quái từ quẻ Mông có ý: học trò tìm thầy, không phải thầy đi tìm học trò.',
 ct:'Tuần đầu ở chỗ làm mới',c:'Ngày thứ ba Huy muốn nghỉ việc vì cái gì cũng không biết. Anh kê ra mười điều chưa hiểu rồi hỏi mỗi ngày hai điều. Hết tuần sau, danh sách còn ba dòng.',
 nho:'Mầm cây đội đất: chậm, cong, mà đang lên.',
 q:'Mọi thứ đang rối. Truân khuyên gì?',o:['Tìm đầu sợi tơ, gỡ từng chút','Giật mạnh cho xong'],d:0,g:'Người quân tử sắp việc như gỡ tơ. Giật mạnh thì tơ càng rối.',viec:'Viết ra một điều bạn chưa hiểu, và hỏi một người.'},
{n:18,ten:'Thái và Bĩ, thông và tắc',han:'泰 · 否',nghia:'Thái là thông suốt. Bĩ là bế tắc.',hinh:'que:11,12',
 y:'Thái có đất ở trên, trời ở dưới. Nghe ngược đời, nhưng khí đất đi xuống, khí trời đi lên nên gặp nhau. Bĩ thì trời trên đất dưới, đúng thứ tự mà ngày càng xa nhau. Điều quan trọng là có gặp nhau hay không.',
 ct:'Hai bữa cơm',c:'Nhà thứ nhất, cha hỏi con thấy thế nào rồi ngồi nghe. Nhà thứ hai, ai cũng ngồi đúng chỗ và không ai nói gì. Nhà thứ hai trông nề nếp hơn, nhưng đó là quẻ Bĩ.',
 nho:'Gặp nhau thì thông, rời nhau thì tắc.',
 q:'Công việc đang rất thuận. Quẻ Thái nhắc điều gì?',o:['Không có bằng nào mà không có dốc','Từ nay sẽ luôn thuận'],d:0,g:'Hào 3 quẻ Thái nói đúng câu ấy. Lúc thông là lúc dễ sửa soạn nhất.',viec:'Gọi cho một người đã lâu bạn chỉ nhắn "ừ".'},
{n:19,ten:'Khiêm, đức khiêm nhường',han:'謙',nghia:'Khiêm là nhún nhường mà không tự hạ thấp mình.',hinh:'que:15',
 y:'Khiêm là quẻ hiếm hoi mà lời của cả sáu hào đều tốt đẹp. Núi vẫn là núi, chỉ là nằm dưới đất. Khiêm không phải nói "tôi dở lắm", mà là có mà không cần phô ra.',
 ct:'Người thợ mộc già',c:'Khách khen cái tủ đẹp. Ông chỉ nói: "Gỗ này tốt". Ba tháng sau khách quay lại, dẫn theo bốn người nữa.',
 nho:'Bớt chỗ nhiều, thêm chỗ ít.',
 q:'Có người khen bạn. Câu nào gần với Khiêm?',o:['"Đâu có, tôi dở lắm"','"Cảm ơn, tôi học được nhiều từ nhóm"'],d:1,g:'Nhận sự thật, chia công cho người khác. Tự hạ mình quá mức không phải là khiêm.',viec:'Khen thật lòng một người đã giúp bạn mà ít ai để ý.'},
{n:20,ten:'Phục, sự trở về',han:'復',nghia:'Phục là quay trở lại.',hinh:'que:23,24',
 y:'Năm hào Âm, và một hào Dương vừa nảy ở dưới cùng. Quẻ đứng ngay trước nó là Bác, khi Dương gần như mất hết. Cùng tắc biến: ngay chỗ tưởng đã hết, mầm quay lại.',
 ct:'Đôi giày chạy bộ',c:'Vân bỏ chạy bộ nửa năm. Hôm nay chị chỉ xỏ giày, đi một vòng quanh nhà rồi về. Không đáng kể gì, nhưng đó là hào Sơ của quẻ Phục.',
 nho:'"Đi chưa xa đã quay lại, rất tốt."',
 q:'Vừa bắt đầu lại một thói quen tốt, nên làm gì?',o:['Tăng gấp ba để bù những ngày đã mất','Làm ít và giữ cho đều'],d:1,g:'Đại Tượng quẻ Phục kể rằng ngày đông chí người xưa đóng cửa ải để nghỉ. Mầm non cần yên tĩnh.',viec:'Quay lại một thói quen cũ, ở mức nhỏ nhất có thể.'},
{n:21,ten:'Khảm và Ly, hiểm nguy và ánh sáng',han:'坎 · 離',nghia:'Khảm là hố, là nước. Ly là sáng, cũng là nương vào.',hinh:'que:29,30',
 y:'Khảm có vạch liền ở giữa: ngoài mềm, trong vững. Gặp hiểm thì giữ lòng tin và đi tiếp như nước. Ly có vạch đứt ở giữa: ngoài sáng, trong rỗng. Lửa phải nương vào củi mới cháy, nên người sáng cũng cần biết mình nương vào đâu.',
 ct:'Nước qua cái hố',c:'Nước gặp hố thì không vòng lại, cũng không than. Nó đầy hố, rồi chảy tiếp. Đó là cách người xưa hiểu chữ "quen với hiểm".',
 nho:'Khảm: đầy hố rồi đi. Ly: có củi mới sáng.',
 q:'Bạn làm việc rất hăng nhưng bỏ ngủ, bỏ bạn bè. Quẻ nào đang nhắc bạn?',o:['Ly: lửa đang hết củi','Khảm: hãy lao vào thêm'],d:0,g:'Ánh sáng nào cũng nương vào một thứ. Củi của bạn là giấc ngủ và người thân.',viec:'Kể ra ba thứ "củi" đang giữ cho bạn sáng.'},
{n:22,ten:'Ký Tế và Vị Tế, xong và chưa xong',han:'既濟 · 未濟',nghia:'Ký là đã, Vị là chưa, Tế là qua sông.',hinh:'vi:63,64',
 y:'Sách không kết thúc bằng quẻ "đã xong" mà bằng quẻ "chưa xong". Ký Tế có mọi hào đúng chỗ, nên chỉ còn đường lệch đi. Vị Tế có mọi hào lệch chỗ, nhưng hào nào cũng có ứng, nên còn nhiều hy vọng.',
 ct:'Ngày sau lễ tốt nghiệp',c:'Hôm qua Khoa thấy mình đã xong. Sáng nay cậu thức dậy và không biết làm gì. Con cáo nhỏ qua gần hết sông mà ướt đuôi, vì tưởng đã tới bờ.',
 nho:'Xong một việc là đứng trước một việc khác.',
 q:'Vì sao sách kết bằng Vị Tế?',o:['Vì biến đổi không có điểm dừng','Vì người viết chưa kịp viết hết'],d:0,g:'Hết 64 quẻ, vòng xoay lại bắt đầu. Đó là chữ "Dịch".',viec:'Nhìn một việc vừa xong: cần canh chừng điều gì?'},
{n:23,ten:'Lập quẻ bằng ba đồng xu',han:'擲錢',nghia:'Trịch tiền là gieo tiền. Cách này ra đời sau cách dùng cỏ thi.',hinh:'xu',
 y:'Gieo ba đồng xu sáu lần, mỗi lần được một hào, ghi từ dưới lên. Quy ước ở đây: mặt ngửa tính 3, mặt sấp tính 2. Tổng 7 là Dương tĩnh, 8 là Âm tĩnh, 9 là Dương động, 6 là Âm động. Có sách quy ước ngược lại; hãy chọn một cách và giữ nguyên.',
 ct:'Đồng xu không biết gì cả',c:'Đồng xu rơi ngẫu nhiên. Nó không biết tương lai của bạn. Giá trị nằm ở chỗ: một góc nhìn bất ngờ buộc bạn nghĩ về chuyện của mình theo lối chưa từng nghĩ.',
 nho:'Với ba xu: 6 và 9 mỗi số 1/8, 7 và 8 mỗi số 3/8. Với cỏ thi: 6 là 1/16, 9 là 3/16, 7 là 5/16, 8 là 7/16.',
 q:'Gieo được hai ngửa, một sấp. Tổng là mấy, hào gì?',o:['8, Âm tĩnh','7, Dương tĩnh','9, Dương động'],d:0,g:'3 + 3 + 2 = 8, là số chẵn nên Âm, và đứng yên.',viec:'Vào trang Gieo quẻ, gieo thử một quẻ cho một câu hỏi mở.'},
{n:24,ten:'Soi một tình huống thật',han:'象 · 數 · 理',nghia:'Tượng là hình ảnh, Số là cấu trúc, Lý là đạo lý.',hinh:'que:39,40',
 y:'Bốn bước. Một, đặt câu hỏi mở: "tôi nên nhìn chuyện này thế nào?", không hỏi "có được không?". Hai, xem Tượng: cảnh trong quẻ giống chuyện của mình ở đâu. Ba, xem Số: hào nào động, có đúng chỗ, có ứng không. Bốn, rút ra Lý: một việc làm được ngay.',
 ct:'Hai người bạn giận nhau',c:'Câu hỏi: "Tôi nên nhìn chuyện này thế nào?". Lấy quẻ Kiển để soi: nước trên núi, đi tới thì khó, quay lại nhìn mình. Việc làm: nhận phần lỗi của mình trước, chưa bàn đúng sai.',
 nho:'Quẻ là tấm gương. Người quyết định là bạn.',
 q:'Câu hỏi nào hợp để soi quẻ?',o:['Tháng sau tôi có trúng số không?','Tôi nên chuẩn bị gì trước khi đổi việc?'],d:1,g:'Câu hỏi về cách sống thì soi được. Câu hỏi đoán kết quả thì không ai trả lời được.',viec:'Viết lại một nỗi lo thành câu hỏi bắt đầu bằng "tôi nên nhìn...".'},
{n:25,ten:'Tự đọc một quẻ bất kỳ',han:'讀卦',nghia:'Độc quái là đọc quẻ.',hinh:'doc:48',
 y:'Bảy câu hỏi: dưới là gì, trên là gì, ghép thành cảnh gì, tên quẻ nói gì, Đại Tượng khuyên gì, hào nào giống chỗ tôi đang đứng, và tôi sẽ làm gì. Trả lời được bảy câu này là bạn đã đọc được cả 64 quẻ.',
 ct:'Đọc thử quẻ Tỉnh',c:'Dưới là gỗ (Tốn cũng là gỗ), trên là nước: cái gàu đưa nước lên. Tên là Tỉnh, cái giếng. Lời khuyên: giúp nhau. Giếng trong mà không ai uống thì uổng. Việc làm: đem điều mình biết ra dạy một người.',
 nho:'Học xong 64 quẻ không phải để biết trước, mà để biết sống lúc này.',
 q:'Bước đầu tiên khi mở một quẻ lạ là gì?',o:['Tìm xem quẻ tốt hay xấu','Nhìn quẻ dưới và quẻ trên, ghép thành cảnh'],d:1,g:'Cảnh đến trước, lời đến sau. Không có quẻ nào chỉ tốt hay chỉ xấu.',viec:'Vào 64 quẻ, chọn một quẻ chưa biết và trả lời bảy câu hỏi vào Sổ tay.'}
];
const THUAT_NGU = `Âm|陰|Phía bóng râm: tĩnh, nhận vào. Vẽ bằng vạch đứt.|2
Bát Quái|八卦|Tám quẻ đơn, mỗi quẻ ba vạch.|5
Cát, hung|吉凶|Thuận và không thuận, nói về hướng của hành động.|15
Cùng tắc biến|窮則變|Tới tận cùng thì đổi chiều.|3
Cửu, Lục|九六|Số 9 chỉ hào Dương, số 6 chỉ hào Âm trong tên hào.|15
Đại Tượng|大象|Câu tả cảnh cả quẻ và điều người quân tử học được.|14
Đắc trung|得中|Hào 2 và hào 5, ở giữa quẻ đơn của mình.|10
Đắc vị|得位|Hào Dương ở chỗ lẻ, hào Âm ở chỗ chẵn.|10
Dịch|易|Biến đổi. Cũng có nghĩa giản dị, và không đổi trong cái đổi.|22
Dương|陽|Phía có nắng: động, cho ra. Vẽ bằng vạch liền.|2
Hào|爻|Một vạch trong quẻ, đếm từ dưới lên.|9
Hào động|動爻|Hào đang chuyển từ Âm sang Dương hoặc ngược lại.|12
Hậu Thiên|後天|Cách xếp Bát Quái như chiếc đồng hồ, theo dòng thời gian.|6
Hối, lận|悔吝|Hối là biết sai mà sửa. Lận là đáng tiếc vì ngại sửa.|15
Lưỡng Nghi|兩儀|Hai dạng Âm và Dương.|2
Ngoại quái|外卦|Quẻ đơn ở trên: hoàn cảnh bên ngoài.|8
Ngũ Hành|五行|Mộc, Hỏa, Thổ, Kim, Thủy: năm kiểu vận động.|7
Nội quái|內卦|Quẻ đơn ở dưới: bên trong, chính mình.|8
Quái từ|卦辭|Lời ngắn nói về cả quẻ.|13
Quân tử|君子|Người biết sửa mình. Trong sách, đây là hình mẫu để học theo.|14
Quẻ biến|變卦|Quẻ có được sau khi các hào động đã đổi.|12
Quẻ hỗ|互卦|Quẻ ẩn bên trong, ghép từ hào 2-3-4 và 3-4-5.|12
Thái Cực|太極|Cái Một trọn vẹn, chưa phân chia.|1
Thoán truyện|彖傳|Phần giải thích quái từ.|13
Thừa (đỡ)|承|Hào dưới đỡ hào ngay trên nó.|11
Thừa (cưỡi)|乘|Hào trên cưỡi lên hào ngay dưới nó.|11
Tiên Thiên|先天|Cách xếp Bát Quái theo cặp đối nhau, như tấm bản đồ.|6
Tiểu Tượng|小象|Câu giải thích ngắn cho từng hào.|15
Trinh|貞|Giữ vững điều đúng.|13
Tứ Tượng|四象|Bốn hình do hai vạch chồng nhau.|4
Tương ứng|應|Quan hệ giữa hào 1-4, 2-5, 3-6 khi một Âm một Dương.|11
Vô cữu|无咎|Không có lỗi. Một lời khen kín đáo.|15`.split('\n').map(r=>r.split('|'));
