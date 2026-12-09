// BigInt JSON serialization.
BigInt.prototype.toJSON = function() {
	return this.toString() + 'n';
}

module.exports = {
    "sourceType": "script",
	"opts": {
		"destination": "build-docs"
	},
	"tags": {
		"allowUnknownTags": true
	},
	"plugins": ["plugins/markdown"],
	"source": {
		"include": ["runtime/scripts","runtime/scripts/parts","themes/default/files/scripts","themes/default/files/scripts/parts","docs.md"]
	},
    "githubRoot": "https://github.com/numbas/Numbas",
    "templates": {
        "default": {
            "includeDate": false
        },
        "monospaceLinks": true
    }
}

