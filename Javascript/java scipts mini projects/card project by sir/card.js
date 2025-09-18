const cardArray = [{
  icon:'fa-graduation-cap',
  title:'Skilled Instructors',
  text:'Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam'
},{
  icon:'fa-globe',
  title:'Online Classes',
  text:'Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam'
},{
  icon:'fa-house',
  title:'Live Sessions',
  text:'Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam'
},{
  icon:'fa-book-open',
  title:'Course Materials',
  text:'Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam'
}]

let section = document.createElement('section')
let body = document.querySelector('body')

body.append(section)
cardArray.forEach((element)=>{
  let card = document.createElement('div')

  let iconTag = document.createElement('i')
  iconTag.className = `fa-solid ${element.icon}`
  card.append(iconTag)

  let h1Tag = document.createElement('h1')
  h1Tag.innerHTML = element.title
  card.append(h1Tag)

  let pTag =document.createElement('p')
  pTag.innerHTML = element.text;
  card.append(pTag)

  section.append(card)
  console.log(element)
})