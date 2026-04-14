import json
import pytest
from pathlib import Path
from analyze_gaps import analyze_project, generate_hash

def test_analyze_project_missing_readme(tmp_path):
    # Setup mock project without README
    project_dir = tmp_path / "mock_project_1"
    project_dir.mkdir()
    
    result = analyze_project(project_dir)
    assert result["truthcert"] is False
    assert result["oa"] is False
    assert "Missing README.md" in result["gaps"]

def test_analyze_project_compliant(tmp_path):
    # Setup mock project with compliant README
    project_dir = tmp_path / "mock_project_2"
    project_dir.mkdir()
    readme = project_dir / "README.md"
    readme.write_text("This project uses TruthCert and is OA-only.", encoding='utf-8')
    
    result = analyze_project(project_dir)
    assert result["truthcert"] is True
    assert result["oa"] is True
    assert len(result["gaps"]) == 0

def test_generate_hash():
    assert generate_hash("test") == "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08"
