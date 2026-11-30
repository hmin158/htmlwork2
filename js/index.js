//quertSelector는 아이디, 클래스, 태그를 선택할 수 있지만 처음 태그만 선택된다.
      /*
      li = document.querySelector("header li");
      console.log(lis);
    */

      //querySelectorAll은 한개 이상의 모든 태그를 배열로 리턴하는 함수
      lis = document.querySelectorAll("header li");

      lis.forEach(element => {
        console.log(element.textContent)
      });

      //이벤트 등록
      lis.forEach(element =>{
        element.addEventListener("click",function(e){
           console.log(element.textContent);
           console.log(e.target.textContent);
           //내가 할 사항
           // li를 클릭할 때 
           // -> textContent를 확인하고 
           // -> ajax 통신을 이용하여 textContent의 값과 일치하는 페이지를 확인하고 로드한 후 
           // -> responseText의 결과값을 manin태그의 공간에 해당값을 삽입한다 
            //const main=document.getElementById("main")
            // , main.innerHTML=responseText

            page="";
          if(element.textContent == "홈"){
            page="main.html"
          }
          else if(element.textContent == "로그인"){
            page="login.html"
          }
          else if(element.textContent == "회원가입"){
            page="member.html"
          }
          else if(element.textContent == "게시판"){
            page="board.html"
          }
        // file(page);

        const xhr=new XMLHttpRequest();

        xhr.open("GET", "/js/"+page);
        xhr.send();

        xhr.onreadystatechange=function(){
      

        const main = document.getElementById("main");
        main.innerHTML= xhr.responseText;
        }

        });
      }
    );


    //내가 한거

    // function file(url){

    //     xhr=new XMLHttpRequest();

    //     xhr.open("GET", "/js/"+url);
    //     xhr.send();

    //     xhr.onreadystatechange=function(){
      
    //     const main = document.getElementById("main");
    //     main.innerHTML= xhr.responseText;
    //   } 
    // }


function sendQuestion(){

    const result= document.getElementById("result");
    const question= document.getElementById("question");

    if (question.value.trim() !==""){  
        const body={"model": "k-exaone_v2.5","messages": [{"role": "system","content":"당신은 간결하고 정확하게 답변하는 기술 어시스턴트입니다. 답변시 한글로 답변"}
      ,{"role": "user","content": `${question.value.trim()} 100자 이내 답변`}] 
      ,"max_tokens": 2048
      ,"temperature": 0.7
    };

    apikey="sk-HNyodpVQk5r6f_5tnLkXdAMEWuBSTwq6AhJHXiQhyo4"
      xhttp=new XMLHttpRequest();
      // xhttp.open("post","https://api.exaone.ai/v1/chat/completions",true);
      xhttp.open("post","http://127.0.0.1:3000/api/chat",true); // proxy 서버에 접속
      xhttp.setRequestHeader("Authorization", `Bearer ${apikey}`);
      xhttp.setRequestHeader("Content-Type", "application/json");

      xhttp.send(JSON.stringify(body));
      xhttp.onload=function(){

        console.log(xhttp.responseText);
        obj=JSON.parse(xhttp.responseText); // parse함수는 객체로 변경해주는 역할을 하며 접근성의 편리가 있음
        result.textContent=obj.choices[0]["message"]["content"].trim();
         }

    }else {
      alert("내용이 없네요.");
      question.focus();
      return;
    }
  

  }
