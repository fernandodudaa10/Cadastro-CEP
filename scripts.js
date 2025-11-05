document.addEventListener('DOMContentLoaded', (event) => {
    const form = document.getElementById('registrationForm');
    const cepInput = document.getElementById('cep');
    const addressInput = document.getElementById('address');
    const neighborhoodInput = document.getElementById('neighborhood');
    const cityInput = document.getElementById('city');
    const stateInput = document.getElementById('state');

    // Função para preencher o endereço automaticamente usando ViaCEP
    function fillAddress(cep) {
        // Remove caracteres não numéricos do CEP
        const cleanCep = cep.replace(/\D/g, '');

        if (cleanCep.length === 8) {
            fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
                .then(response => response.json())
                .then(data => {
                    if (!data.erro) {
                        addressInput.value = data.logradouro;
                        neighborhoodInput.value = data.bairro;
                        cityInput.value = data.localidade;
                        stateInput.value = data.uf;
                    } else {
                        // Limpa os campos se o CEP for inválido
                        addressInput.value = '';
                        neighborhoodInput.value = '';
                        cityInput.value = '';
                        stateInput.value = '';
                        alert('CEP não encontrado.');
                    }
                })
                .catch(error => {
                    console.error('Erro ao buscar CEP:', error);
                    alert('Erro ao buscar CEP. Tente novamente mais tarde.');
                });
        }
    }

    // Adiciona o evento 'blur' (quando o campo perde o foco) ao input do CEP
    cepInput.addEventListener('blur', (e) => {
        fillAddress(e.target.value);
    });

    // Função para salvar os dados do formulário no localStorage
    function saveForm() {
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            cep: cepInput.value,
            address: addressInput.value,
            neighborhood: neighborhoodInput.value,
            city: cityInput.value,
            state: stateInput.value,
        };
        localStorage.setItem('userFormData', JSON.stringify(formData));
    }

    // Adiciona o evento 'input' a todos os campos para salvar automaticamente
    form.addEventListener('input', saveForm);

    // Função para restaurar os dados do formulário do localStorage
    function restoreForm() {
        const savedData = localStorage.getItem('userFormData');
        if (savedData) {
            const formData = JSON.parse(savedData);
            document.getElementById('name').value = formData.name || '';
            document.getElementById('email').value = formData.email || '';
            cepInput.value = formData.cep || '';
            addressInput.value = formData.address || '';
            neighborhoodInput.value = formData.neighborhood || '';
            cityInput.value = formData.city || '';
            stateInput.value = formData.state || '';
        }
    }

    // Restaura os dados ao carregar a página
    restoreForm();

    // Adiciona o evento de submissão do formulário (opcional, para limpar após o envio)
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Usuário cadastrado com sucesso! (Dados no console)');
        console.log('Dados do formulário:', Object.fromEntries(new FormData(form)));
        localStorage.removeItem('userFormData'); // Limpa os dados salvos após o envio
        form.reset(); // Reseta o formulário
    });
});