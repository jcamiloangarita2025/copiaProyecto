const express = require('express');
const router = express.Router();
const RegistroF = require('../models/RegistroF');

// Crear movimiento
router.post('/', async (req, res) => {
  try {
    const { usuario, descripcion, monto, tipo, categoria, responsable, fechaMovimiento } = req.body;

    if (!usuario ||!descripcion || !monto || !tipo || !categoria || !responsable || !fechaMovimiento) {
      return res.json({
        ok: false,
        message: 'Todos los campos son obligatorios'
      });
    }

    // Validación estricta del dropdown
    if (!['Gasto', 'Ingreso'].includes(tipo)) {
      return res.json({
        ok: false,
        message: 'Tipo inválido'
      });
    }


    const mov = new RegistroF({ usuario, descripcion, monto, tipo, categoria, responsable, fechaMovimiento });
    await mov.save();
    res.json({ ok: true, mov , message: 'Registro Financiero Guardado Correctamente'});
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false });
  }
});



// Listar movimientos filtrando por usuario (query ?user=...)
router.get('/', async (req, res) => {
  try {
    const user = req.query.user;
    if (!user) return res.json([]);
    const lista = await RegistroF.find({ usuario: user }).sort({ createdAt: -1 });
    res.json(lista);
  } catch (err) {
    console.error(err);
    res.status(500).json([]);
  }
});

// Actualizar movimiento por id
router.put('/:id', async (req, res) => {
  try {
    const {descripcion,monto,tipo,categoria,responsable,fechaMovimiento} = req.body;
    const upd = await RegistroF.findByIdAndUpdate(
      req.params.id,
      { descripcion,monto, tipo,categoria,responsable, fechaMovimiento},
      { new: true }   // devuelve el documento actualizado
    );
    if (!upd) {
      return res.json({ ok: false, message: 'Registro no encontrado'
      });
    }
    res.json({ ok: true, registroF: upd
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false });
  }
});


// Borrar movimiento
router.delete('/:id', async (req, res) => {
  try {
    await RegistroF.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false });
  }
});

module.exports = router;