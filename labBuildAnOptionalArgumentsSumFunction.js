function addTogether(...args) {
    let sum = 0;
    function func(...args2){
      if(typeof args2[0] === "number" && !isNaN(args2[0]))
      return args[0] + args2[0];
    }
    
    if(args.length === 2) {
      if((typeof args[0] === "number" && !isNaN(args[0])) && (typeof args[1] === "number" && !isNaN(args[1]))) {
        sum = args[0] + args[1];
        return sum;
      }else {
        return undefined;
      }
    }
    if(args.length === 1) {
      if(typeof args[0] === "number" && !isNaN(args[0])) {
        return func;
      }
      else {
        return undefined;
      }
    }
  }