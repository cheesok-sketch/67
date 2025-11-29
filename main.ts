enum RadioMessage {
    troll = 34171,
    Piersce_VoiceMessage = 23841,
    message1 = 49434,
    Piersce_TextMessage = 54444
}
input.onButtonPressed(Button.A, function () {
    record.startRecording(record.BlockingState.Blocking)
})
input.onGesture(Gesture.LogoUp, function () {
    basic.showArrow(ArrowNames.North)
    basic.pause(67)
    basic.clearScreen()
})
input.onGesture(Gesture.TiltLeft, function () {
    basic.showArrow(ArrowNames.East)
    basic.pause(67)
    basic.clearScreen()
})
radio.onReceivedMessage(RadioMessage.Piersce_TextMessage, function () {
    basic.showString("anything to say?")
})
input.onGesture(Gesture.ScreenDown, function () {
    radio.sendMessage(RadioMessage.troll)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendMessage(RadioMessage.Piersce_TextMessage)
})
input.onButtonPressed(Button.B, function () {
    radio.sendMessage(RadioMessage.Piersce_VoiceMessage)
})
input.onGesture(Gesture.Shake, function () {
    basic.showString("Hello!")
    for (let index = 0; index < 2; index++) {
        led.plot(0, 0)
        led.unplot(2, 0)
        basic.pause(100)
        led.plot(0, 1)
        led.unplot(1, 0)
        basic.pause(100)
        led.plot(0, 2)
        led.unplot(0, 0)
        basic.pause(100)
        led.plot(0, 3)
        led.unplot(0, 1)
        basic.pause(100)
        led.plot(0, 4)
        led.unplot(0, 2)
        basic.pause(100)
        led.plot(1, 4)
        led.unplot(0, 3)
        basic.pause(100)
        led.plot(2, 4)
        led.unplot(0, 4)
        basic.pause(100)
        led.plot(3, 4)
        led.unplot(1, 4)
        basic.pause(100)
        led.plot(4, 4)
        led.unplot(2, 4)
        basic.pause(100)
        led.plot(4, 3)
        led.unplot(3, 4)
        basic.pause(100)
        led.plot(4, 2)
        led.unplot(4, 4)
        basic.pause(100)
        led.plot(4, 1)
        led.unplot(4, 3)
        basic.pause(100)
        led.plot(4, 0)
        led.unplot(4, 2)
        basic.pause(100)
        led.plot(3, 0)
        led.unplot(4, 1)
        basic.pause(100)
        led.plot(2, 0)
        led.unplot(4, 0)
        basic.pause(100)
        led.plot(1, 0)
        led.unplot(3, 0)
        basic.pause(100)
    }
    led.unplot(2, 0)
    basic.pause(100)
    led.unplot(1, 0)
    basic.showLeds(`
        # # . # #
        # . . . #
        # # # . #
        # . # . #
        # # # . #
        `)
    basic.clearScreen()
})
input.onGesture(Gesture.TiltRight, function () {
    basic.showArrow(ArrowNames.West)
    basic.pause(67)
    basic.clearScreen()
})
input.onGesture(Gesture.LogoDown, function () {
    basic.showArrow(ArrowNames.South)
    basic.pause(67)
    basic.clearScreen()
})
radio.onReceivedMessage(RadioMessage.troll, function () {
    led.setBrightness(255)
    for (let index = 0; index < 6; index++) {
        basic.showLeds(`
            # # . # #
            # . . . #
            # # # . #
            # . # . #
            # # # . #
            `)
        basic.pause(10)
        basic.clearScreen()
        basic.pause(10)
    }
})
radio.onReceivedMessage(RadioMessage.message1, function () {
    record.playAudio(record.BlockingState.Blocking)
})
record.setMicGain(record.AudioLevels.High)
