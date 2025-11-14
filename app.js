

const NameTage = document.getElementById("DisplayName")
const ImageTage = document.getElementById("DisplayImage")
const playBtn = document.getElementById("play")
const privBtn = document.getElementById("priv")
const nextBtn = document.getElementById("next")
const slider = document.getElementById("slider")
const volumeSlider =document.getElementById("volume-slider")
const SongList = document.getElementById("right")

const playlist = [
    {
        displayName :  "Alone",
        trackName :  "Audio0",
        img :  "Alone.jpg"
    },
    {
        displayName :  "Exp1",
        trackName :  "Audio1",
        img :  "Exp-1.jpg"
    },
    {
        displayName :  "EXP2",
        trackName :  "Audio2",
        img :  "Exp-2.jpg"
    },
    {
        displayName :  "Gorilla",
        trackName :  "Audio3",
        img :  "gorilla.jpg"
    },
]



let currInd = 0
let currObj = playlist [currInd]
let currSong = new Audio(`./Midea/${currObj.trackName}.mp3`)
currSong.volume = 0.2

playBtn.addEventListener("click" , () => {
    if(playBtn.classList.contains("fa-circle-play"))
    {
        playBtn.classList.remove("fa-circle-play")
        playBtn.classList.add("fa-circle-pause")
        currSong.play()
        ImageTage.src = "./Midea/" + currObj.img
        NameTage.innerText = currObj.displayName
        
    }
    else{
        currSong.pause()
        playBtn.classList.remove("fa-circle-pause")
        playBtn.classList.add("fa-circle-play")

    }
      
      currSong.addEventListener("timeupdate" , () => {
        slider.value = (currSong.currentTime / currSong.duration) * 100
      })


      
})


for(let item of playlist)
{
    let pTage = document.createElement("p")
    pTage.innerText = item.displayName
    SongList.appendChild(pTage)

    pTage.addEventListener("click" , () => {
        let clickedSong = playlist.find((item) => {
            return item.displayName == pTage.innerText
        })
        currSong.pause()
        currSong = new Audio (`./Midea/${clickedSong.trackName}.mp3`)
        currSong.play()

         ImageTage.src = "./Midea/" + clickedSong.img
         NameTage.innerText = clickedSong.displayName
         playBtn.classList.remove("fa-circle-play")
         playBtn.classList.add("fa-circle-pause")

    currSong.addEventListener("timeupdate" , () => {
    slider.value = (currSong.currentTime / currSong.duration) * 100
      })

    })
}


volumeSlider.addEventListener("change" , () => {
    currSong.value =volumeSlider.value / 100
})


nextBtn.addEventListener("click" , () => {
    currSong.pause()
    currInd++

    if(currInd == playlist.length) 
    {
        currInd = 0

    }
    playBtn.classList.remove("fa-circle-play")
    playBtn.classList.add("fa-circle-pause")
    currObj = playlist[currInd]
    currSong = new Audio(`./Midea/${currObj.trackName}.mp3`)
    currSong.play()
    ImageTage.src = "./Midea/" + currObj.img
    NameTage.innerText = currObj.displayName

    currSong.addEventListener("timeupdate" , () => {
    slider.value = (currSong.currentTime / currSong.duration) * 100
      })
    

})


privBtn.addEventListener("click" , () => {
    currSong.pause()
    currInd--

    if(currInd == -1) 
    {
        currInd = playlist.length - 1
        
    }
    playBtn.classList.remove("fa-circle-play")
    playBtn.classList.add("fa-circle-pause")
    currObj = playlist[currInd]
    currSong = new Audio(`./Midea/${currObj.trackName}.mp3`)
    currSong.play()
    ImageTage.src = "./Midea/" + currObj.img
    NameTage.innerText = currObj.displayName

    currSong.addEventListener("timeupdate" , () => {
    slider.value = (currSong.currentTime / currSong.duration) * 100
      })
    

})


slider.addEventListener("input" , () => {
    currSong.currentTime= (slider.value * currSong.duration) / 100
    currSong.currentTime = seekTime;
})


