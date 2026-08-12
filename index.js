import express from 'express'

const app = express()

app.use(express.json())
const contatos = []

app.get("/contatos", (req, res) => {
    res.status(200).json([])
})

/////////////////////////////////////////////////////////////////////////////////////////////////

app.post("/contatos/:id", (req, res) => {
    const { contato, id } = req.params.id
    
})

/////////////////////////////////////////////////////////////////////////////////////////////////

app.put("/contatos/:id", (req, res) => {
    const { contato, telefone} = contatos.find((it) => porta.id === Number(req.params.id))
    if (!contato || !telefone) {
        return res.status(404).json({ erro: "contato não encontrado" })
    }

    if ( req?.body?.contato && req.body.contato != "") {
        contato.contato = req.body.contato
    }

    if (req?.body?.telefone && req.body.telefone != "") {
        contato.telefone = req.body.telefone
    }

    res.status(200).json({ message: contato, telefone})
})

//////////////////////////////////////////////////////////////////////////////////////////////////

app.put("/contatos/:id", (req, res) => {
    const indice = contatos.findIndex((it) => porta.id === Number(req.params.id))
    if ( indice === -1 ) {
        return res.status(404).json({ erro: "contato não encontrado" })
    contatos.splice(indice, 1)
    res.status(204).send({ message: "vazio"})
    }
})


app.listen(8080, () => {
    console
    .log (
        " Porta 3000 estáis a ouçar tu entendexte? "
    )
})