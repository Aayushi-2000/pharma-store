import {StatusCodes} from 'http-status-codes';

export function getFactorial(request,response){
    var num= parseInt(request.params.n)
    // var num = request.body.n;
    if(num<0){
        response.status(StatusCodes.BAD_REQUEST).json({massage:"only +ve numbers are allowed"});
           }
    else{
        var f=1;
        // var num= request.body.n;
        for (var i=1; i<=num; i++){
               f=f*i;
        }
        response.status(StatusCodes.OK).json({factorial:f})
    }
}

  export function sum(request,response){
     var a= parseInt(request.params.x);
     var b=parseInt(request.params.y)
     var c=a+b;
     response.send("sum is "+c);
}

  export function add(request,response){
     var a= request.body.x;
     var b= request.body.y
     var c=a+b;
     response.json({sum:c});
}