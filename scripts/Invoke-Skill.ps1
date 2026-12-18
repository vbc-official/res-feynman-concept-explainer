<#
.SYNOPSIS
PowerShell runner for standalone skill repository res-feynman-concept-explainer.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/res-feynman-concept-explainer'
)

$ErrorActionPreference = 'Stop'
$SkillId = '459'
$SkillSlug = 'res-feynman-concept-explainer'
$RepoUrl = 'https://github.com/vbc-official/res-feynman-concept-explainer.git'

$RequiredInputs = @(
    @{ Field = 'Target Concept'; Detail = 'Specific topic, algorithm, theorem, or mechanism to master and explain.' },
    @{ Field = 'Target Audience Level'; Detail = 'Baseline knowledge of the intended reader (e.g., curious 12-year-old, junior engineer, executive).' },
    @{ Field = 'Reference Material'; Detail = 'Source textbook, paper, or documentation used to verify technical accuracy.' },
    @{ Field = 'Depth Goal'; Detail = 'Whether the explanation needs conceptual intuition only or intuitive + quantitative mechanics.' }
)
$Checklist = @(
    'Zero-jargon plain-language explanation tailored to the target audience.',
    'Gap audit log showing which conceptual leaps were identified and resolved.',
    'Grounded analogy with explicit breakdown boundaries.',
    '3-sentence core intuition summary and self-test prediction question.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Mastering Complex Technical Topics via the Feynman Technique'
            Category = 'Research, Learning & Critical Thinking'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
