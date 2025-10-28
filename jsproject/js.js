let index=0;

function changeColours(){
    let colors =["red", "orange" ,"yellow","green","blue","indigo","voilet"];
    document.getElementsByTagName("body")[0].style.background =colors[index++];
    if(index>colors.length-1)
        index=0;
}