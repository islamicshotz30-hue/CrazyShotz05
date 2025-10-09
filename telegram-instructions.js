export default function TelegramInstructions() {
  return (
    <div className="min-h-screen flex items-start justify-center p-6 bg-gradient-to-r from-purple-600 to-pink-400">
      <div className="max-w-2xl w-full bg-white p-6 rounded-2xl shadow">
        <h1 className="text-2xl font-bold mb-3">Telegram Login — Quick Setup</h1>
        <p className="mb-3">Telegram web login uses the <strong>Telegram Login Widget</strong>. Follow these steps:</p>
        <ol className="list-decimal ml-5 mb-3">
          <li>Create a bot with <code>@BotFather</code> and get your <code>BOT_TOKEN</code>.</li>
          <li>Set your bot's username (you'll need <code>@YourBotUser</code> for the widget).</li>
          <li>On your public site, include the Telegram widget snippet (see README) and set <code>data-telegram-login</code> to your bot username.</li>
          <li>When widget returns auth data, POST it to a server endpoint that validates the hash using your <code>BOT_TOKEN</code>.</li>
        </ol>
        <p className="text-sm text-gray-600">See README.md in the project for example code and verification helper.</p>
      </div>
    </div>
  )
}
