//1 .
     line=''
     for(i=1;i<=4;i++){
        line = line+'*'
     }
     console.log(line)
      
     for(let i=1;i<=4;i++){
      console.log ('****')
     }

   //   ii.

     for(i=1;i<=4;i++){
      line=''
     
     for(j=1;j<=4;j++)
      line=line+'*'

   }
   console.log(line)

   //2.

   
   for(i=1;i<=4;i++){
        line = ''

      for(j=1;j<=i;j++){
         line=line+'*'
     
   }
   console.log(line)

}

//3

for(i=1;i<=4;i++){
        line = ''

      for(j=4;j>=i;j--){
         line=line+'*'
     
   }
   console.log(line)

}

//4 .

for(i=1;i<=4;i++){
        line = ''

      for(j=1;j<=4+i-1;j++){
       if(j<=4-i){
         line=line+' '
       } else{
         line = line+'*'
       }
      }
   
   console.log(line)

}

//5
for(i=1;i<=4;i++){
        line = ''

      for(j=1;j<=4+i-1;j++){
       if(j<=4-i){
         line=line+' '
       } else{
         line = line+'*'
       }
      }
    for(j=4;j>=1+i-4;j--){
       if(j<=4-i){
         line=line+' '
       } else{
         line = line+'*'
       }
      }
   console.log(line)

}