var fullNameInput = document.getElementById("fullName")
var phoneNumberInput = document.getElementById("phoneNumber")
var emailAddressInput = document.getElementById("emailAddress")
var addressInput = document.getElementById("address")
var groupInput = document.getElementById("group")
var notesInput = document.getElementById("notes")
var isFavoriteInput = document.getElementById("isFavorite")
var isEmergencyInput = document.getElementById("isEmergency")
var ContactList = []
var ContactListFav = []
var ContactListEmer = []
if(localStorage.getItem("contactitem")){
     ContactList = JSON.parse(localStorage.getItem("contactItem"))
     displayContactList();
     getEmerItem();
     getFavItem();
}


function addContact(){ 
    var UserContant = {
      userName : fullNameInput.value,
      userNumber : phoneNumberInput.value,
      userEmail : emailAddressInput.value,
      userAddress : addressInput.value,
      userGroup : groupInput.value,
      userNotes : notesInput.value,
      userFav : isFavoriteInput.Checked,
      userEmer : isEmergencyInput.Checked

    }
    ContactList.push(UserContant)
    localStorage.setItem("contactItem" , JSON.stringify(ContactList))
    displayContactList();
    getEmerItem()
    getFavItem()
    console.log(ContactList);
}


function displayContactList(){
  var cartona =""
  for(var i=0 ; i<ContactList.length;i++){
     cartona +=`
     <div class="col-md-6">
        <div class="card contact-card h-100">
            <div class="card-body p-4">
                <div class="d-flex align-items-center gap-3 mb-3">
                    <div class="avatar-box bg-teal-avatar">AH</div>
                    <div>
                        <h5 class="card-title fw-bold text-dark mb-1">${ContactList[i].userName}</h5>
                        <div class="contact-item">
                            <i class="fa-solid fa-phone text-primary"></i>
                            <span>${ContactList[i].userNumber}</span>
                        </div>
                    </div>
                </div>

                <div class="contact-details mb-3">
                    <div class="contact-item mb-2">
                        <i class="fa-solid fa-envelope text-purple-icon"></i>
                        <span>${ContactList[i].userEmail}</span>
                    </div>
                    <div class="contact-item mb-3">
                        <i class="fa-solid fa-location-dot text-success"></i>
                        <span>${ContactList[i].userAddress}</span>
                    </div>
                </div>

                <div class="mb-3">
                    <span class="badge tag-badge bg-family-tag">${ContactList[i].userGroup}</span>
                </div>

                <hr class="text-muted opacity-25 my-3">
                <div class="d-flex justify-content-between align-items-center action-buttons">
                    <div class="d-flex gap-3">
                    <button class="action-btn text-success" title="call">
                    <i class="fa-solid fa-phone"></i>
                    </button>

                    <button class="action-btn text-purple-icon" title="Email">
                    <i class="fa-solid fa-envelope"></i>
                    </button>
                    </div>

                    <div class="d-flex gap-3 text-secondary">

                    ${ContactList[i].userFav?`<button onclick= toggleFav(${i}) style="color:yellow" class="action-btn-gray" title="Favorite">
                    <i class="fs-solid far fa-star"></i>
                    </button>` : `<button onclick= toggleFav(${i}) class="action-btn-gray" title="Favorite">
                    <i class="fa-regular fa-star"></i>
                    </button>`}
                      

                    ${ContactList[i].userEmer?`<button onclick= "toggleEmer(${i})" style = "color:red" class="action-btn-gray" title="Emergency">
                    <i class="fa-solid fa-heart-pulse"></i>
                    </button>` : `<button onclick= "toggleEmer(${i})" class="action-btn-gray" title="Emergency">
                    <i class="far fa-heart"></i>
                    </button>`}
                    

                    <button onclick="updateContact(${i})" data-bs-toggle="modal" data-bs-target="#addContactModal" class="action-btn-gray" title="Edit">
                    <i class="fa-solid fa-pencil"></i>
                    </button>

                    <button onclick="deleteContact(${i})" class="action-btn-gray text-danger-hover" title="Delete">
                    <i class="fa-solid fa-trash"></i>
                    </button>
                    
                    </div>
                </div>
            </div>
        </div>
    </div>
        
     `
 
  }

  document.getElementById("rowData").innerHTML = cartona;




}

function getFavItem(){
  
  ContactListFav=[]
  var cartona = "";
  for(var i = 0 ; i<ContactList.length ; i++){
    if(ContactList[i].userFav){
      ContactListFav.push(ContactList[i])

    }
  }
// console.log("Fav");

for(var i =0 ; i<ContactListFav.length ; i++){
    cartona = `
    <div class ="sidebar-contact-card">
      <div class ="sidebar-contact-info">
      <h5>${ContactListFav[i].userName}</h5>
      <p>${ContactListFav[i].userNumber}</p>
      </div>
      <button class ="sidebar-call-btn favorites-call">
      <i class ="fas fa-phone"></i>
      </button>
    </div>
    `
  }
  document.getElementById("favoritesList").innerHtml = cartona;
}

function getEmerItem(){
  ContactListEmer=[]
  var cartona = ''
  for(var i = 0 ; i<ContactList.length ; i++){
    if(ContactList[i].userEmer){
      ContactListEmer.push(ContactList[i])

    }
  }

  for(var i =0 ; i<ContactListEmer.length ; i++){
    cartona = `
    <div class ="sidebar-contact-card">
      <div class ="sidebar-contact-info">
      <h5>${ContactListEmer[i].userName}</h5>
      <p>${ContactListEmer[i].userNumber}</p>
      </div>
      <button class ="sidebar-call-btn favorites-call">
      <i class ="fas fa-phone"></i>
      </button>
    </div>
    `
  }
  document.getElementById("emergencyList").innerHtml = cartona;
}


function toggleFav(index){
ContactList[index].userFav = !ContactList[index].userFav 
localStorage.setItem("contactItem" ,JSON.stringify(ContactList))
displayContactList();
getFavItem()
}


function toggleEmer(index){
ContactList[index].userEmer = !ContactList[index].userEmer 
localStorage.setItem("contactItem" ,JSON.stringify(ContactList))
displayContactList();
getEmerItem()
}

var searchInput= document.getElementById("searchInput")
function searchContact(){
  var cartona = ""
  for(var i=0 ; i<ContactList.length ; i++){
    if(ContactList[i].userName.tolowerCase().includes(searchInput.value.tolowerCase()) ||ContactList[i].userNumber.includes(searchInput.value)){

      
      cartona +=`
     <div class="col-md-6">
        <div class="card contact-card h-100">
            <div class="card-body p-4">
                <div class="d-flex align-items-center gap-3 mb-3">
                    <div class="avatar-box bg-teal-avatar">AH</div>
                    <div>
                        <h5 class="card-title fw-bold text-dark mb-1">${ContactList[i].userName}</h5>
                        <div class="contact-item">
                            <i class="fa-solid fa-phone text-primary"></i>
                            <span>${ContactList[i].userNumber}</span>
                        </div>
                    </div>
                </div>

                <div class="contact-details mb-3">
                    <div class="contact-item mb-2">
                        <i class="fa-solid fa-envelope text-purple-icon"></i>
                        <span>${ContactList[i].userEmail}</span>
                    </div>
                    <div class="contact-item mb-3">
                        <i class="fa-solid fa-location-dot text-success"></i>
                        <span>${ContactList[i].userAddress}</span>
                    </div>
                </div>

                <div class="mb-3">
                    <span class="badge tag-badge bg-family-tag">${ContactList[i].userGroup}</span>
                </div>

                <hr class="text-muted opacity-25 my-3">
                <div class="d-flex justify-content-between align-items-center action-buttons">
                    <div class="d-flex gap-3">
                    <button class="action-btn text-success" title="call">
                    <i class="fa-solid fa-phone"></i>
                    </button>

                    <button class="action-btn text-purple-icon" title="Email">
                    <i class="fa-solid fa-envelope"></i>
                    </button>
                    </div>

                    <div class="d-flex gap-3 text-secondary">

                    ${ContactList[i].userFav?`<button onclick= toggleFav(${i}) style="color:yellow" class="action-btn-gray" title="Favorite">
                    <i class="fs-solid far fa-star"></i>
                    </button>` : `<button onclick= toggleFav(${i}) class="action-btn-gray" title="Favorite">
                    <i class="fa-regular fa-star"></i>
                    </button>`}
                      

                    ${ContactList[i].userEmer?`<button onclick= "toggleEmer(${i})" style = "color:red" class="action-btn-gray" title="Emergency">
                    <i class="fa-solid fa-heart-pulse"></i>
                    </button>` : `<button onclick= "toggleEmer(${i})" class="action-btn-gray" title="Emergency">
                    <i class="far fa-heart"></i>
                    </button>`}
                    

                    <button class="action-btn-gray" title="Edit">
                    <i class="fa-solid fa-pencil"></i>
                    </button>

                    <button class="action-btn-gray text-danger-hover" title="Delete">
                    <i class="fa-solid fa-trash"></i>
                    </button>
                    
                    </div>
                </div>
            </div>
        </div>
    </div>
        
     `
    }
  }

    document.getElementById("rowData").innerHTML = cartona;


}

function deleteContact(index){
  ContactList.splice(index ,1)
  localStorage.setItem("contactItem" , JSON.stringify(ContactList))
    displayContactList();
    getEmerItem()
    getFavItem()

}

var currentIndex;
function updateContact(index){
currentIndex = index
  document.getElementById("editContactModalLabel").classList.replace("d-none" , "d-block")
  document.getElementById("addContactModalLabel").classList.replace("d-block" , "d-none")

  document.getElementById("updateContactBtn").classList.replace("d-none" , "d-block")
  document.getElementById("saveContactBtn").classList.replace("d-block" , "d-none")

 fullNameInput.value = ContactList[index].userName
 phoneNumberInput.value = ContactList[index].userNumber
 emailAddressInput.value = ContactList[index].userEmail
 addressInput.value = ContactList[index].userAddress
 groupInput.value = ContactList[index].userGroup
 notesInput.value = ContactList[index].userNotes
 isFavoriteInput.Checked = ContactList[index].userFav
 isEmergencyInput.Checked = ContactList[index].userEmer
}


 function updateItem(){

  var UserContant = {
      userName : fullNameInput.value,
      userNumber : phoneNumberInput.value,
      userEmail : emailAddressInput.value,
      userAddress : addressInput.value,
      userGroup : groupInput.value,
      userNotes : notesInput.value,
      userFav : isFavoriteInput.Checked,
      userEmer : isEmergencyInput.Checked

    }
    ContactList.splice(currentIndex ,1 , UserContant);

    localStorage.setItem("contactItem" , JSON.stringify(ContactList))
    displayContactList();
    getEmerItem()
    getFavItem()
      document.getElementById("updateContactBtn").classList.replace( "d-block" ,"d-none")
  document.getElementById("saveContactBtn").classList.replace("d-none" ,"d-block")

 }

//  document.getElementById("addContactModal").addEventListener("hidden.bs.modal" , function(){
//     document.getElementById("updateContactBtn").classList.replace("d-none" , "d-block")
//   document.getElementById("saveContactBtn").classList.replace("d-block" , "d-none")
//  })


