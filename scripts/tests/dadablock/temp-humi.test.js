module.exports = [
    {
        name: 'temperature selector reads tuple index zero',
        extension: 'dadablockTempHumi',
        block: 'dadablockTempHumi_read',
        fields: {TEMPHUMI: '0', IICPORT: '1'},
        expect: [
            'import Hiwonder_DEV',
            'tmphumi = Hiwonder_DEV.DEV_TH(Hiwonder_DEV.Port(1))',
            'result = (tmphumi.read_Temp_Humi()[0])'
        ],
        notExpect: [
            'tmphumi.read_Temp_Humi()[1]',
            'Hiwonder.TempSensor',
            'Hiwonder_IIC',
            'readTemp()',
            'readHumidity()'
        ]
    },
    {
        name: 'humidity selector reads tuple index one',
        extension: 'dadablockTempHumi',
        block: 'dadablockTempHumi_read',
        fields: {TEMPHUMI: '1', IICPORT: '4'},
        expect: [
            'import Hiwonder_DEV',
            'tmphumi = Hiwonder_DEV.DEV_TH(Hiwonder_DEV.Port(4))',
            'result = (tmphumi.read_Temp_Humi()[1])'
        ],
        notExpect: [
            'tmphumi.read_Temp_Humi()[0]',
            'Hiwonder.TempSensor',
            'Hiwonder_IIC',
            'readTemp()',
            'readHumidity()'
        ]
    }
];
