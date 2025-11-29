enum RadioMessage {
    Piersce_VoiceMessage = 23841,
    message1 = 49434,
    Piersce_TextMessage = 54444
}
input.onButtonPressed(Button.A, function () {
    record.startRecording(record.BlockingState.Blocking)
})
input.onGesture(Gesture.TiltLeft, function () {
	
})
input.onGesture(Gesture.ScreenUp, function () {
	
})
input.onGesture(Gesture.ScreenDown, function () {
	
})
input.onButtonPressed(Button.AB, function () {
    radio.sendMessage(RadioMessage.message1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendMessage(RadioMessage.message1)
})
input.onGesture(Gesture.TiltRight, function () {
	
})
radio.onReceivedMessage(RadioMessage.message1, function () {
    record.playAudio(record.BlockingState.Blocking)
})
basic.showString("Hello!")
led.plot(0, 0)
basic.pause(100)
led.plot(0, 1)
basic.pause(100)
led.plot(0, 2)
basic.pause(100)
led.plot(0, 3)
basic.pause(100)
led.plot(0, 4)
basic.pause(100)
led.plot(1, 4)
basic.pause(100)
led.plot(2, 4)
basic.pause(100)
led.plot(3, 4)
basic.pause(100)
led.plot(4, 4)
basic.pause(100)
led.plot(4, 3)
basic.pause(100)
led.plot(4, 2)
basic.pause(100)
led.plot(4, 1)
basic.pause(100)
led.plot(4, 0)
basic.pause(100)
led.plot(3, 0)
basic.pause(100)
led.plot(2, 0)
basic.pause(100)
led.plot(1, 0)
basic.pause(100)
basic.clearScreen()
record.setMicGain(record.AudioLevels.High)
