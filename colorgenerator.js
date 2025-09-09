class ColorGenerator {

    rgbCreator() {
        let r = Math.floor(Math.random() * 255);
        let g = Math.floor(Math.random() * 255);
        let b = Math.floor(Math.random() * 255); 

        //Lines 9-10 turn the randomized RGB values into Number representation.
        /*let stringRep = r.toString() + g.toString() + b.toString(); 
        let result = Number.parseInt(stringRep);*/ 

        //Lines 13-14 can be used to display randomized RGB value onto Webpage
        /*const display = document.getElementById("colorDisplay");
        display.textContent = result;*/ 

        document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    }
}  

let color = new ColorGenerator(); 
document.getElementById("colorSwitch").addEventListener("click", () => color.rgbCreator());