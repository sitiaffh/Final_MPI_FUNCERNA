function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6bQ1zDOtlYk":
        Script1();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgSong');
audio.src="1.mp3";
audio.load();
audioplay();
audio.volume = 0.2
}

