// change main image on hover only
function previewImage(img) {
    document.getElementById("mainImage").src = img.src;

    // remove active border from others
    document.querySelectorAll(".thumb").forEach(t => t.classList.remove("active-thumb"));

    // highlight hovered one
    img.classList.add("active-thumb");
}

// select size box
function selectSize(box) {
    document.querySelectorAll(".size-box").forEach(b => b.classList.remove("active-size"));
    box.classList.add("active-size");
}

// input validation example
document.getElementById("zip").addEventListener("blur", function() {
    if(this.value.trim() === "") {
        this.classList.add("error");
    } else {
        this.classList.remove("error");
    }
});
document.querySelector(".add-cart-btn").addEventListener("click", function() {

    let zip = document.getElementById("zip");
    let msg = document.getElementById("massege");
    let date = document.getElementById("date");

    let valid = true;

    // reset previous errors
    zip.classList.remove("error");
    msg.classList.remove("error");
    date.classList.remove("error");

    // check zip
    if (zip.value.trim() === "") {
        zip.classList.add("error");
        valid = false;
    }

    // check message
    if (msg.value.trim() === "") {
        msg.classList.add("error");
        valid = false;
    }

    // check date
    if (date.value.trim() === "") {
        date.classList.add("error");
        valid = false;
    }

    if (!valid) {
        alert("❌ يرجى تعبئة جميع البيانات المطلوبة!");
        return;
    }

    // SUCCESS
    alert("✅ تم إضافة المنتج إلى السلة بنجاح!");
});
