function event::onLoad() {
	log('load')
}
function event::onUnload() {
	log('unload')
}
function event::onConnect() {
	log('connect')
}
function event::onDisconnect() {
	log('disconnect')
}

function event::onChannelText(_a, _b, _c) {
	log('c_text:' + _c)
}
function event::onChannelNotice() {
	log('c_notice')
}
function event::onChannelAction() {
	log('c_action')
}

function event::onTalkText() {
	log('t_text')
}
function event::onTalkNotice() {
	log('t_notice')
}
function event::onTalkAction() {
	log('t_action')
}

function event::onNewTalk() {
	log('t_new')
}

function event::onDccChatText() {
	log('dcc_text')
}
function event::onDccSend() {
	log('dcc_send')
}
function event::onDccChat() {
	log('dcc_chat')
}

function event::onJoin() {
	log('join');
}
function event::onPart() {
	log('part');
}
function event::onQuit() {
	log('quit');
}
function event::onKick() {
	log('kick');
}
function event::onNick() {
	log('nick');
}
function event::onMode() {
	log('mode');
}
function event::onTopic(p,c,topic) {
	log('topic');
	log(topic);
}
function event::onInvite() {
	log('invite');
}

function event::onNumericReply() {
	log('numeric_reply')
}
function event::onCtcp() {
	log('ctcp')
}
function event::onCtcpReply() {
	log('ctcp_reply')
}
function event::onModeChange() {
	log('mode_change')
}
function event::onHighlight() {
	log('highlight')
}
function event::onSendingCommand() {
	log('sending_command')
}