let musics = [
    {id:"S01" ,title:"See you Again",artist:"Wiz khalifa",genre:"indie",duration:"235"},
    {id:"S02",title:"Shape of you",artist:"Ed Sheeran",genre:"indie",duration:"240"},
    {id:"S03",title:"My demon",artist:"Imagine dragon",genre:"rock",duration:"220"},
    {id:"S04" ,title:"2 word",artist:"madge",genre:"Pop",duration:"200"},
    {id:"S05" ,title:"Legend never die",artist:"madge",genre:"rap",duration:"190"},
];
let choose;
function addmusic(){
    let newsongname;
    let newsongartist;
    let newsonggenre;
    let repeatsongartist;
    let repeatsong;
    let newidsong;
    let repeatidsong;
    let wrongduration;
    let newsongduration;
    do {
        newidsong = prompt(` Nhập ID cho bài hát mới`).toUpperCase();
        repeatidsong = musics.some((value)=> value.id === newidsong);
        if(repeatidsong){
            alert(`Id ${newidsong} đã tồn tại,vui lòng nhập id khác`)
        }
    } while (repeatidsong);
    do {
    newsongname = prompt(` Nhập tên bài hát mới muốn thêm`);
    repeatsong = musics.some((value)=> value.title === newsongname)
    newsongartist = prompt(` Nhập tên tác giả bài hát`);
    repeatsongartist = musics.some((value)=>value.artist === newsongartist)
        if(repeatsong && repeatsongartist){
            alert(` Bài hát này đã có trong playlist,vui lòng nhập lại`);
        }
    } while (repeatsong && repeatsongartist);
    newsonggenre = prompt(` nhập thể loại của bài hát(rock,ballad,indie,pop,rap,electronic)`).toLowerCase();
do {
    newsongduration = +parseInt(` Nhập thời lượng bài hát mới`);
    if(newsongduration <= 0){
        alert(` Thời lượng của bài hát không được nhỏ hơn 0 và phải là số nguyên`)
    }
} while (newsongduration <= 0);
let newsong={
    id:newidsong,
    title:newsongname,
    artist:newsongartist,
    genre:newsonggenre,
    duration:newsongduration,
}
musics.push(newsong);
alert(`Đã thêm bài hát ${newsongname} thành công`);
}
function deletesong(){
    let findsong = prompt(` Nhập tên bài hát cần tìm`);
    let found = musics.find((value)=>value.title === findsong);
    if(found){
        confirm(`Ban có chắc muốn xóa không`)
        musics.splice(found,1);
        alert(`Đã xóa thành công`);
    }else{
        alert(` Không tìm thấy bài hát`)
    }
}
function showplaylist(){
    musics.forEach((value,index)=>{
        console.log(`id:${value.id}||title:${value.title}||artist:${value.artist}||genre:${value.genre}||duration:${value.duration}`);
    })
}
function updatesong(){
    let findsong = prompt(` Nhập tên bài hát cần tìm`);
    let found = musics.find((value)=>value === findsong);
    if(found){
        let updateduration = parseInt(` nhập thời lượng mới của bài hát${findsong}:`);
        let updategenre = prompt(` Nhập thể loại mới của bài hát ${findsong}`);
        if(updateduration && updateduration ==""){
            musics.duration = updateduration;
        }
        if(updategenre && updategenre == ""){
            musics.genre = updategenre;
        }
    }
}
function findsong(){
    let choosefind;
    choosefind = +prompt(` Bạn muốn tìm theo tên bài hát hay tác giả(1.tên bài hát/2.tác giả)`)
    if(choosefind === 1){
        let find = prompt(` Nhập tên bài hát bạn muốn tìm`).toLowerCase();
        let found = musics.find((value) => value.title.toLowerCase() === find)
        if(found){
            console.log(`id:${found.id}||name:${found.title}||artist:${found.artist}||genre:${found.genre}||duration:${found.duration}`);
        }else{
            alert(` Không tìm thấy bài hát`);
        }
    }
    if(choosefind === 2){
        let result = [];
        let findartist = prompt(` Nhập tên tác giả bạn muốn tìm:`);
        musics.forEach((value,index)=>{
            if(value.artist.toLowerCase().includes(findartist)){
                result.push(`id:${value.id}||name:${value.title}||artist:${value.artist}||genre:${value.genre}||duration:${value.duration}`)
            }
        })
        console.table(result.length>0?result.join("\n"):"Không tìm thấy");
    }
}
function filtergenre(){
    let findgenre = prompt(` Nhập thể loại bài hát bạn muốn tìm:`).toLowerCase();
    let foundgenre = musics.filter((value)=>value.genre === findgenre);
    if(foundgenre){
        foundgenre.forEach((value,index)=>{
            console.log(`id:${value.id}||name:${value.title}||artist:${value.artist}||genre:${value.genre}||duration:${value.duration}`);
        })
    }
}
function totalduration(){
    let sum = musics.reduce((total,cur)=>{
        return total + +cur.duration;
    },0);
    console.log(` Tổng thời lượng của playlist (Giây): ${sum}`);
    let summin = Math.floor(sum/60);
    console.log(` Tổng thời lượng của playlist (phút):${summin}phút`);
}
function sortplaylist(){
    let asc = musics.sort((a,b)=> a.duration-b.duration);
    console.log(asc);
    let desc = musics.sort((a,b)=> b.duration-a.duration );
    console.log(desc);
    
    
}
do {
    choose = +prompt(`
        1.Thêm bài hát
        2.Xóa bài hát
        3.hiển thị danh sách playlist
        4.Cập nhật thông tin bài hát
        5.Tìm bài hát
        6.Lọc bài hát theo thể loại
        7.Tính tổng thời lượng playlist
        8.sắp xếp playlist theo thời lượng
        9.Xác định trend nhạc
        0.Thoát chương trình`)
    switch (choose) {
        case 1:
            addmusic();
            break;
        case 2:
            deletesong();
            break;
        case 3:
            showplaylist();
            break;
        case 4:
            updatesong();
            break;
        case 5:
            findsong();
            break;
        case 6:
            filtergenre();
            break;
        case 7:
            totalduration();
            break;
        case 8:
            sortplaylist();
            break;
        case 9:
            break;
        case 0:
            break;
        default:
            break;
    }
} while (choose != 0);