// closure type 

function outerFunction(){
    function innerFunction(){
        console.log('THis is the inner function');
    }
    return innerFunction;
}

const output = outerFunction();
output()

function counter(owner){
    let count = 0;
    function counts(){
        count++
        console.log('value of count :',owner,count);
    }
    return counts;
}

const sohanCounter = counter('sohan')
sohanCounter()
sohanCounter()
sohanCounter()
sohanCounter()
sohanCounter()

const sadiacounter =  counter('sadia')

sadiacounter()
sadiacounter()
sadiacounter()
sadiacounter()

// const result = counter()
// result()
// result()
// result()