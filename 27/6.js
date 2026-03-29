// callback function

function great(nam){
    console.log(`hello ${nam}`);
}

function nam(na,callback){
    callback(na)
}
nam('sohan',great)


// closure 
function counter(){
    let count = 0;
    function counts(owner){
        count++
        console.log('value of count :',owner,count);
    }
    return counts;
}

const sohanCounter = counter()
const sohan= counter()
sohanCounter('sohan')
sohan('sami')