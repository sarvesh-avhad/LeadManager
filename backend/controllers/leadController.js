const Lead = require('../models/Lead');

exports.createLead = async (req, res) => {
    try {
        const { name, contact_info, requirement, status } = req.body;

        if (!name || !contact_info) {
            return res.status(400).json({ message: 'Name and Contact Info are required' });
        }


        const lead = await Lead.create({
            name,
            contact_info,
            requirement,
            status,
            created_by: req.user.id
        });
        res.status(201).json(lead);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getLeads = async (req, res) => {
    try {
        let leads;
        if (req.user.role === 'admin') {
            leads = await Lead.findAll();
        } else {
            leads = await Lead.findAll({ where: { created_by: req.user.id } });
        }
        res.json(leads);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateLead = async (req, res) => {
    try {
        const lead = await Lead.findByPk(req.params.id);
        if (!lead) return res.status(404).json({ message: 'Lead not found' });

        if (req.user.role !== 'admin' && lead.created_by !== req.user.id) {
            return res.status(403).json({ message: 'Access denied' });
        }

        await lead.update(req.body);
        res.json(lead);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteLead = async (req, res) => {
    try {
        const lead = await Lead.findByPk(req.params.id);
        if (!lead) return res.status(404).json({ message: 'Lead not found' });

        if (req.user.role !== 'admin' && lead.created_by !== req.user.id) {
            return res.status(403).json({ message: 'Access denied' });
        }

        await lead.destroy();
        res.json({ message: 'Lead deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
