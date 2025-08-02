let alunos = [];
const tabela = $('#alunos-tabela');

function renderTabela() {
    tabela.html('');
    alunos.forEach((aluno, index) => {
        tabela.append(`
                <tr>
                    <td>${index + 1}</td>
                    <td>${aluno.nome}</td>
                    <td>${aluno.idade}</td>
                    <td>${aluno.telefone}</td>
                    <td>${aluno.curso}</td>
                    <td>
                        <button class="btn btn-warning btn-sm" onclick="editarAluno(${index})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="removerAluno(${index})">Remover</button>
                    </td>
                </tr>`);
    });
}

function adicionarAluno() {
    $('#form-aluno')[0].reset();
    $('#aluno-id').val('');
    $('#modalAluno').modal('show');
}

function editarAluno(index) {
    const aluno = alunos[index];
    $('#aluno-id').val(index);
    $('#aluno-nome').val(aluno.nome);
    $('#aluno-idade').val(aluno.idade);
    $('#aluno-telefone').val(aluno.telefone);
    $('#aluno-curso').val(aluno.curso);
    $('#modalAluno').modal('show');
}

function removerAluno(index) {
    if (confirm('Deseja remover este aluno?')) {
        alunos.splice(index, 1);
        renderTabela();
    }
}

$('#form-aluno').on('submit', function (e) {
    e.preventDefault();
    const id = $('#aluno-id').val();
    const nome = $('#aluno-nome').val();
    const idade = $('#aluno-idade').val();
    const telefone = $('#aluno-telefone').val();
    const curso = $('#aluno-curso').val();

    if (id) {
        alunos[id] = { nome, idade, telefone, curso };
    } else {
        alunos.push({ nome, idade, telefone, curso });
    }

    renderTabela();
    $('#modalAluno').modal('hide');
});

// Adicionar evento para o botão de adicionar aluno
$('#btn-add-aluno').click(function () {
    adicionarAluno();
});