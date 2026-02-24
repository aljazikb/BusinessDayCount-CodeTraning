** start of script.js **

 function countBusinessDays(start, end) {
        start=new Date(start)
        end= new Date(end)

        let count=0;
        while(start<=end){
            if(start.getDay()!=0 && start.getDay()!=6){
              
               count++;
            }
            start.setDate(start.getDate()+1)

        }
    

        return count;
    }

** end of script.js **

