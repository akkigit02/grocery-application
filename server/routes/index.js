const router = require('express').Router()

router.use('/auth', require('./authentication.route'))
router.use('/common', require('./common.route'))

module.exports = router