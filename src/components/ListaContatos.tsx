import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import styled from 'styled-components'
import { adicionarContato, removerContato, editarContato, Contato } from '../slices/contatosSlice'

const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  font-family: Arial, sans-serif;
  padding: 0 20px;
`

const Titulo = styled.h1`
  text-align: center;
  color: #333;
  margin-bottom: 30px;
`

const Formulario = styled.div`
  background: #f9f9f9;
  padding: 24px;
  border-radius: 10px;
  margin-bottom: 30px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
`

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin-bottom: 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 15px;
  box-sizing: border-box;
`

const Botao = styled.button<{ cor?: string }>`
  padding: 10px 16px;
  background: ${(props) => props.cor || '#4CAF50'};
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  margin-right: 8px;

  &:hover {
    opacity: 0.85;
  }
`

const CartaoContato = styled.div`
  background: white;
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 16px 20px;
  margin-bottom: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
`

const InfoContato = styled.div`
  p { margin: 4px 0; color: #555; font-size: 14px; }
  strong { font-size: 16px; color: #222; }
`

const Acoes = styled.div`
  display: flex;
  gap: 8px;
`

const ListaContatos = () => {
  const dispatch = useDispatch()
  const contatos = useSelector((state: any) => state.contatos.lista)

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [editandoId, setEditandoId] = useState<number | null>(null)

  const limparFormulario = () => {
    setNome('')
    setEmail('')
    setTelefone('')
    setEditandoId(null)
  }

  const salvar = () => {
    if (!nome || !email || !telefone) {
      alert('Preencha todos os campos!')
      return
    }

    if (editandoId !== null) {
      dispatch(editarContato({ id: editandoId, nome, email, telefone }))
    } else {
      dispatch(adicionarContato({ id: Date.now(), nome, email, telefone }))
    }

    limparFormulario()
  }

  const iniciarEdicao = (contato: Contato) => {
    setEditandoId(contato.id)
    setNome(contato.nome)
    setEmail(contato.email)
    setTelefone(contato.telefone)
  }

  return (
    <Container>
      <Titulo>📋 Lista de Contatos</Titulo>

      <Formulario>
        <Input
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <Input
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />
        <Botao onClick={salvar}>
          {editandoId !== null ? 'Salvar Edição' : 'Adicionar Contato'}
        </Botao>
        {editandoId !== null && (
          <Botao cor="#999" onClick={limparFormulario}>Cancelar</Botao>
        )}
      </Formulario>

      {contatos.length === 0 && (
        <p style={{ textAlign: 'center', color: '#aaa' }}>Nenhum contato adicionado ainda.</p>
      )}

      {contatos.map((contato: Contato) => (
        <CartaoContato key={contato.id}>
          <InfoContato>
            <strong>{contato.nome}</strong>
            <p>📧 {contato.email}</p>
            <p>📞 {contato.telefone}</p>
          </InfoContato>
          <Acoes>
            <Botao cor="#2196F3" onClick={() => iniciarEdicao(contato)}>Editar</Botao>
            <Botao cor="#f44336" onClick={() => dispatch(removerContato(contato.id))}>Remover</Botao>
          </Acoes>
        </CartaoContato>
      ))}
    </Container>
  )
}

export default ListaContatos