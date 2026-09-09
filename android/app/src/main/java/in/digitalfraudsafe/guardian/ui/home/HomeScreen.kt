package `in`.digitalfraudsafe.guardian.ui.home

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.domain.CheckKind
import `in`.digitalfraudsafe.guardian.domain.CheckTool
import `in`.digitalfraudsafe.guardian.domain.homeSafetyTools
import `in`.digitalfraudsafe.guardian.ui.components.DgHeroHeader
import `in`.digitalfraudsafe.guardian.ui.components.DgPrimaryButton
import `in`.digitalfraudsafe.guardian.ui.components.HistoryRow
import `in`.digitalfraudsafe.guardian.ui.components.ToolCompactCard
import `in`.digitalfraudsafe.guardian.ui.components.UpgradeTeaser
import `in`.digitalfraudsafe.guardian.ui.theme.DgBlue
import `in`.digitalfraudsafe.guardian.ui.theme.DgIndigo
import `in`.digitalfraudsafe.guardian.ui.theme.DgMuted
import `in`.digitalfraudsafe.guardian.ui.theme.ScamRed
import `in`.digitalfraudsafe.guardian.ui.theme.ScamRedDark

@Composable
fun HomeScreen(
    onOpenCheck: (CheckKind, String?) -> Unit,
    onOpenResult: (String) -> Unit,
    onScamMode: () -> Unit,
    viewModel: HomeViewModel = viewModel(),
) {
    val state by viewModel.state.collectAsState()

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 20.dp, vertical = 16.dp),
    ) {
        DgHeroHeader(
            title = stringResource(R.string.tagline),
            subtitle = stringResource(R.string.tagline_sub),
        )

        Spacer(Modifier.height(16.dp))
        DgPrimaryButton(
            text = stringResource(R.string.check_something),
            onClick = { onOpenCheck(CheckKind.Message, null) },
        )

        Spacer(Modifier.height(20.dp))
        SafetyToolsSection(tools = homeSafetyTools, onOpenCheck = onOpenCheck)

        Spacer(Modifier.height(16.dp))
        Button(
            onClick = onScamMode,
            modifier = Modifier.fillMaxWidth(),
            colors = ButtonDefaults.buttonColors(containerColor = Color.Transparent),
            shape = RoundedCornerShape(16.dp),
            contentPadding = PaddingValues(0.dp),
            elevation = ButtonDefaults.buttonElevation(defaultElevation = 6.dp),
        ) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(
                        brush = Brush.horizontalGradient(listOf(ScamRed, ScamRedDark)),
                        shape = RoundedCornerShape(16.dp),
                    )
                    .padding(vertical = 15.dp),
                contentAlignment = Alignment.Center,
            ) {
                Text(
                    "🛑 ${stringResource(R.string.scam_mode)}",
                    fontWeight = FontWeight.Bold,
                    color = Color.White,
                    style = MaterialTheme.typography.titleMedium,
                )
            }
        }

        Spacer(Modifier.height(20.dp))
        UpgradeTeaser()

        if (state.recent.isNotEmpty()) {
            Spacer(Modifier.height(20.dp))
            Text(
                stringResource(R.string.recent_checks),
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
            )
            Spacer(Modifier.height(8.dp))
            state.recent.take(3).forEach { check ->
                HistoryRow(
                    riskLevel = check.riskLevel,
                    riskScore = check.riskScore,
                    category = check.scamCategory,
                    onClick = { onOpenResult(check.id) },
                )
                Spacer(Modifier.height(8.dp))
            }
        }
    }
}

@Composable
private fun SafetyToolsSection(
    tools: List<CheckTool>,
    onOpenCheck: (CheckKind, String?) -> Unit,
) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column {
            Text(
                stringResource(R.string.toolkit_label).uppercase(),
                style = MaterialTheme.typography.labelMedium,
                color = DgIndigo,
                fontWeight = FontWeight.Bold,
            )
            Text(
                stringResource(R.string.safety_tools),
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold,
            )
        }
        Box(
            modifier = Modifier
                .clip(RoundedCornerShape(50))
                .background(Brush.horizontalGradient(listOf(DgBlue.copy(0.12f), DgIndigo.copy(0.12f))))
                .padding(horizontal = 10.dp, vertical = 5.dp),
        ) {
            Text(
                "${tools.size} tools",
                style = MaterialTheme.typography.labelMedium,
                color = DgIndigo,
                fontWeight = FontWeight.Bold,
            )
        }
    }
    Spacer(Modifier.height(12.dp))
    ToolGrid(tools = tools, onOpenCheck = onOpenCheck)
}

@Composable
private fun ToolGrid(
    tools: List<CheckTool>,
    onOpenCheck: (CheckKind, String?) -> Unit,
) {
    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
        tools.chunked(2).forEach { rowTools ->
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                rowTools.forEach { tool ->
                    ToolCompactCard(
                        tool = tool,
                        onClick = { onOpenCheck(tool.kind, null) },
                        modifier = Modifier.weight(1f),
                    )
                }
                if (rowTools.size == 1) {
                    Spacer(Modifier.weight(1f))
                }
            }
        }
    }
}
