class ColorGenerator {

    rgbCreator() {
        let r = Math.floor(Math.random() * 100);
        let g = Math.floor(Math.random() * 100);
        let b = Math.floor(Math.random() * 100); 

        let stringRep = r.toString() + g.toString() + b.toString(); 
        let result = Number.parseInt(stringRep); 

        console.log(result);

        return result;
    }
}  

function pressedButton() {
    
}

let color = new ColorGenerator(); 
color.rgbCreator(); 
setInterval(color.rgbCreator(), 1000);