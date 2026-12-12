function solve(input) {

    function printWizard(wizards) {
        for (let wizard of wizards) {
            console.log(`Student: ${wizard.name}`);
            console.log(`- Spells: ${wizard.spells.join(", ")}`);
            console.log(`- Mana: ${wizard.mana}`);
        }
    }

    function getWizardIndex(wizardName, wizards) {
        for (let i = 0; i < wizards.length; i++) {
            if (wizards[i].name === wizardName) {
                return i;
            }
        }
        return -1;
    }

    let current_index = 1;
    const numberOfWizard = Number(input[0]);
    let wizards = [];
    const FULL_MANA = 100;

    for (let i = 1; i < numberOfWizard + 1; i++) {
        const [studentName, spells, mana] = input[i].split("-");
        const wizard = { name: studentName, spells: spells.split(","), mana: Number(mana) };
        wizards.push(wizard);
        current_index++;
    }

    for (let i = current_index; i < input.length; i++) {

        if (input[i] === "Spell Concluded!") {
            break;
        }

        const actionList = input[i].split(" * ");

        if (actionList[0] === "Cast Spell") {
            const [wizardName, spell, manaRequired] = [actionList[1], actionList[2], Number(actionList[3])];
            const wizardIndex = getWizardIndex(wizardName, wizards);
            if (wizardIndex !== -1) {
                if (wizards[wizardIndex].spells.includes(spell) && wizards[wizardIndex].mana >= manaRequired) {
                    wizards[wizardIndex].mana -= manaRequired;
                    console.log(`${wizardName} successfully cast ${spell} and now has ${wizards[wizardIndex].mana} mana!`);
                } else {
                    console.log(`${wizardName} cannot cast ${spell} due to lack of Spell or mana!`)
                }
            }

        } else if (actionList[0] === "Meditate") {
            let [wizardName, manaRecover] = [actionList[1], Number(actionList[2])];
            const wizardIndex = getWizardIndex(wizardName, wizards);
            if (wizards[wizardIndex].mana === 100) {
                console.log(`${wizardName} is already at full mana!`);
            } else {
                const manaToRecover = FULL_MANA - wizards[wizardIndex].mana;
                manaRecover = manaRecover > manaToRecover ? manaToRecover : manaRecover;
                wizards[wizardIndex].mana += manaRecover;
                console.log(`${wizardName} meditated and recovered ${manaRecover} mana!`);
            }
        } else if (actionList[0] === "Learn") {
            const [wizardName, newSpell] = [actionList[1], actionList[2]];
            const wizardIndex = getWizardIndex(wizardName, wizards);
            if (wizards[wizardIndex].spells.indexOf(newSpell) !== -1) {
                console.log(`${wizardName} already knows ${newSpell}.`);
            } else {
                wizards[wizardIndex].spells.push(newSpell);
                console.log(`${wizardName} has learned ${newSpell}!`);
            }
        }
    }

    printWizard(wizards);
}

solve([
    "3",
    "Elias-Fireball,Lightning Bolt-100",
    "Lyra-Teleport,Heal-5",
    "Zane-Transfiguration-70",
    "Meditate * Elias * 50",
    "Cast Spell * Lyra * Teleport * 10",
    "Learn * Lyra * Fireball",
    "Cast Spell * Lyra * Fireball * 2",
    "Cast Spell * Zane * Transfiguration * 80",
    "Learn * Elias * Lightning Bolt",
    "Spell Concluded!"
]);