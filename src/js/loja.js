const buttons = document.querySelectorAll(".produto");

buttons.forEach((btnProduto) => {
    btnProduto.addEventListener("click", () => {

        const name = btnProduto.querySelector("h3").innerText;
        const price = btnProduto.querySelector(".preco-produto")?.innerText;

        const savedProductsJSON = localStorage.getItem("savedProductsJSON")
        const productsList = savedProductsJSON ? JSON.parse(savedProductsJSON) : [];
        const updateProductsList = [...productsList, { name, price }];

        localStorage.setItem("savedProductsJSON", JSON.stringify(updateProductsList))

        setTimeout(() => alert(`Você adicionou ${name} ao carrinho de compras!`), 200);
    });
});