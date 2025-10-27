
var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategInput = document.getElementById("productCategory");
var productDesInput = document.getElementById("productDescription");

var productImageInput = document.getElementById("productImage");

var productSearchInput = document.getElementById("productSearchInpu");

var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");

var temp;

var products = [];

var regex = {
    productName: {
        value: /^[A-Z][a-z]{2,10}$/,
        isValid: false
    },
    productPrice: {
        value: /^([1-9][0-9]{2,3}|10000)$/,
        isValid: false
    },
    productCategory: {
        value: /^(tv|mobile|screen|laptob)$/i,
        isValid: false
    },
    productDescription: {
        value: /^[A-Z a-z0-9]{10,100}$/,
        isValid: false
    },
    productImage: {
        value: /(\.jpg|\.jpeg|\.png)$/,
        isValid: false
    }
}


if (localStorage.getItem("Products") != null) {
    //         parse ==> بتحول من سترنج ل object    
    products = JSON.parse(localStorage.getItem("Products"));
    readProduct(products);
}

function addButton() {

    var product = {
        id: products.length,
        name: productNameInput.value,
        price: productPriceInput.value,
        category: productCategInput.value,
        description: productDesInput.value,
        // image:productImageInput.value //==> داا بيجيبلي fake path
        image: productImageInput.files[0]?.name, // ==> optional chain
    }

    products.push(product);

    //علشان اشيل علامه الصح من عند input image بعد ال add
    if (productImageInput.files.length == 1) {
        productImageInput.classList.remove("is-invalid", "is-valid");
    }

    //             java script object notation ==> stringify هتحول الاراي ل string
    localStorage.setItem("Products", JSON.stringify(products));

    readProduct(products)

    clearForm();
}

function readProduct(list) {

    var cartona = " ";

    for (var i = 0; i < list.length; i++) {

        if (list[i] == null) {
            continue;
        }

        if (productSearchInput.value == "") {
            list[i].newName = null;
        }

        cartona += `
                    <tr>
                        <th scope="row">${i + 1}</th>
                        <td><img src="./Images/${list[i].image ? list[i].image : "not-found image.jpg"}" ></td>
                        <td>${list[i].newName ? list[i].newName : list[i].name}</td>
                        <td>${list[i].price}</td>
                        <td>${list[i].category}</td>
                        <td>${list[i].description}</td>
                        <td>
                            <button type="button" class="btn btn-danger" onclick="deleteProduct(${list[i].id})"><i class="fa-solid fa-trash"></i> Delete</button>
                            <button type="button" class="btn btn-success" onclick="fillFormAndToggle(${list[i].id})"><i class="fa-solid fa-pen-to-square"></i> Update</button>
                        </td>
                    </tr>
        `
    }

    document.getElementById("myTableBody").innerHTML = cartona;
}

function deleteProduct(id) {
    // products.splice(index, 1);

    // readProduct(products);

    // localStorage.setItem("Products", JSON.stringify(products));

    // for (var i = 0; i < products.length; i++) {
    //     if (id == products[i].id) {
    //         products.splice(i, 1);
    //         readProduct(products);
    //         localStorage.setItem("Products", JSON.stringify(products));
    //         break;
    //     }
    // }

    products[id] = null;
    readProduct(products);
    localStorage.setItem("Products", JSON.stringify(products));
}

function fillFormAndToggle(id) {
    temp = id;

    for (var i = 0; i < products.length; i++) {
        if (id == products[i]?.id) {
            productNameInput.value = products[i]?.name;
            productPriceInput.value = products[i]?.price;
            productCategInput.value = products[i]?.category;
            productDesInput.value = products[i]?.description;
            // productImageInput.value = products[index].image; //الطريقه دي مش هتشتغل 
        }
    }

    addBtn.classList.add("d-none");
    updateBtn.classList.replace("d-none", "d-block");
}

function updateProduct() {
    products[temp].name = productNameInput.value;
    products[temp].price = productPriceInput.value;
    products[temp].category = productCategInput.value;
    products[temp].description = productDesInput.value;
    products[temp].image = productImageInput.files[0]?.name;

    readProduct(products)

    localStorage.setItem("Products", JSON.stringify(products));

    addBtn.classList.replace("d-none", "d-block");
    updateBtn.classList.add("d-none");

    clearForm();
}

function clearForm() {
    productNameInput.value = null; // او " "
    productPriceInput.value = null;
    productCategInput.value = null;
    productDesInput.value = null;
    productImageInput.value = null;

    productNameInput.classList.remove("is-invalid", "is-valid")
    productPriceInput.classList.remove("is-invalid", "is-valid")
    productCategInput.classList.remove("is-invalid", "is-valid")
    productDesInput.classList.remove("is-invalid", "is-valid")
}

function searchNameProduct(term) {
    //علشان لو السيرش فاضي ميدخلش اللوب اصلاا
    if (term == "") {
        readProduct(products);
        return;
    }

    var searchItem = [];

    for (var i = 0; i < products.length; i++) {
        if (products[i]?.name.toLowerCase().includes(term.toLowerCase())) {

            products[i].newName = products[i]?.name.replace(term.toLowerCase(), `<span class="text-danger">${term}</span>`)
            searchItem.push(products[i]);
        }
    }
    readProduct(searchItem);
}

function validationProductInputs(element) {

    if (regex[element.id].value.test(element.value)) {
        // element.classList.replace("is-invalid", "is-valid");
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        regex[element.id].isValid = true;

        element.nextElementSibling.classList.add("d-none")
    } else {
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
        regex[element.id].isValid = false;

        element.nextElementSibling.classList.remove("d-none")
    }

    if (element.value == "") {
        element.classList.remove("is-invalid", "is-valid");
        element.nextElementSibling.classList.add("d-none")
    }

    toggleAddButton();

    addBtn.addEventListener("click", function () {
        addBtn.disabled = true;
    })
}

function toggleAddButton() {
    if (regex.productName.isValid == true && regex.productPrice.isValid == true && regex.productCategory.isValid == true && regex.productDescription.isValid == true && regex.productImage.isValid == true) {
        addBtn.disabled = false;
    } else {
        addBtn.disabled = true;
    }
}















